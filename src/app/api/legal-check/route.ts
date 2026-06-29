import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { documents, legalChecks } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

interface LegalFinding {
  issue: string;
  severity: "high" | "medium" | "low";
  suggestion: string;
}

function analyzeDocument(content: string, docType: string): { score: number; findings: LegalFinding[]; status: string } {
  const findings: LegalFinding[] = [];
  let score = 100;
  const lowerContent = content.toLowerCase();

  // Check for key legal clauses based on document type
  if (docType === "privacy_policy" || lowerContent.includes("privacy")) {
    if (!lowerContent.includes("data collection") && !lowerContent.includes("collect")) {
      findings.push({
        issue: "Missing data collection disclosure",
        severity: "high",
        suggestion: "Add a clear section describing what user data you collect and how."
      });
      score -= 20;
    }
    if (!lowerContent.includes("cookies")) {
      findings.push({
        issue: "No cookie policy mentioned",
        severity: "medium",
        suggestion: "Include information about cookie usage if your site uses them."
      });
      score -= 10;
    }
    if (!lowerContent.includes("third party") && !lowerContent.includes("third-party")) {
      findings.push({
        issue: "Third-party sharing not addressed",
        severity: "medium",
        suggestion: "Clarify whether you share data with third parties and under what circumstances."
      });
      score -= 10;
    }
    if (!lowerContent.includes("gdpr") && !lowerContent.includes("ccpa") && !lowerContent.includes("rights")) {
      findings.push({
        issue: "User rights not specified",
        severity: "medium",
        suggestion: "Include user rights section covering access, deletion, and portability."
      });
      score -= 10;
    }
  }

  if (docType === "terms_of_service" || lowerContent.includes("terms") || lowerContent.includes("service")) {
    if (!lowerContent.includes("limitation of liability") && !lowerContent.includes("liability")) {
      findings.push({
        issue: "No liability limitation clause",
        severity: "high",
        suggestion: "Add a limitation of liability clause to protect your business."
      });
      score -= 20;
    }
    if (!lowerContent.includes("governing law") && !lowerContent.includes("jurisdiction")) {
      findings.push({
        issue: "Governing law not specified",
        severity: "medium",
        suggestion: "Specify which jurisdiction's laws govern the agreement."
      });
      score -= 10;
    }
    if (!lowerContent.includes("termination") && !lowerContent.includes("terminate")) {
      findings.push({
        issue: "Termination clause missing",
        severity: "medium",
        suggestion: "Include terms for how either party can terminate the agreement."
      });
      score -= 10;
    }
    if (!lowerContent.includes("intellectual property") && !lowerContent.includes("ip")) {
      findings.push({
        issue: "Intellectual property rights not addressed",
        severity: "medium",
        suggestion: "Clarify ownership of content, trademarks, and user-generated content."
      });
      score -= 10;
    }
  }

  if (docType === "contract" || lowerContent.includes("agreement") || lowerContent.includes("parties")) {
    if (!lowerContent.includes("payment") && !lowerContent.includes("fee")) {
      findings.push({
        issue: "Payment terms not defined",
        severity: "high",
        suggestion: "Clearly specify payment amounts, schedules, and methods."
      });
      score -= 20;
    }
    if (!lowerContent.includes("confidentiality") && !lowerContent.includes("confidential")) {
      findings.push({
        issue: "No confidentiality clause",
        severity: "medium",
        suggestion: "Add confidentiality provisions to protect sensitive information."
      });
      score -= 10;
    }
    if (!lowerContent.includes("dispute") && !lowerContent.includes("arbitration")) {
      findings.push({
        issue: "Dispute resolution not addressed",
        severity: "medium",
        suggestion: "Include dispute resolution mechanism (arbitration, mediation, or court)."
      });
      score -= 10;
    }
  }

  if (docType === "business_registration" || lowerContent.includes("registration")) {
    if (!lowerContent.includes("ein") && !lowerContent.includes("tax id")) {
      findings.push({
        issue: "Tax identification not mentioned",
        severity: "medium",
        suggestion: "Ensure you have obtained an EIN or relevant tax ID."
      });
      score -= 10;
    }
    if (!lowerContent.includes("license") && !lowerContent.includes("permit")) {
      findings.push({
        issue: "Licenses and permits not addressed",
        severity: "medium",
        suggestion: "List all required business licenses and permits for your industry."
      });
      score -= 10;
    }
  }

  // General checks for all documents
  if (content.length < 200) {
    findings.push({
      issue: "Document appears too short",
      severity: "low",
      suggestion: "Consider expanding the document with more detailed provisions."
    });
    score -= 5;
  }

  if (!lowerContent.includes("date") && !lowerContent.includes("effective")) {
    findings.push({
      issue: "Effective date not specified",
      severity: "low",
      suggestion: "Include the effective date of the document."
    });
    score -= 5;
  }

  const status = score >= 80 ? "compliant" : score >= 50 ? "needs_review" : "non_compliant";
  
  return { score: Math.max(0, score), findings, status };
}

export async function POST(req: NextRequest) {
  try {
    const { name, type, content, businessPlanId } = await req.json();
    
    const [doc] = await db.insert(documents).values({
      name,
      type,
      content,
      businessPlanId: businessPlanId || null,
    }).returning();
    
    const analysis = analyzeDocument(content, type);
    
    const [check] = await db.insert(legalChecks).values({
      documentId: doc.id,
      status: analysis.status,
      score: analysis.score,
      findings: analysis.findings,
    }).returning();
    
    return NextResponse.json({ document: doc, check });
  } catch (error) {
    console.error("Legal check error:", error);
    return NextResponse.json(
      { error: "Failed to perform legal check" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const docs = await db.select().from(documents).orderBy(desc(documents.createdAt));
    const checks = await db.select().from(legalChecks).orderBy(desc(legalChecks.checkedAt));
    
    return NextResponse.json({ documents: docs, checks });
  } catch (error) {
    console.error("Get legal checks error:", error);
    return NextResponse.json(
      { error: "Failed to fetch legal checks" },
      { status: 500 }
    );
  }
}
