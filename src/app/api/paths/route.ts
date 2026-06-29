import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { businessPaths } from "@/db/schema";
import { eq } from "drizzle-orm";

const defaultPaths = [
  {
    name: "SaaS Startup",
    category: "Technology",
    description: "Build a software-as-a-service product that solves a specific problem for businesses or consumers. Recurring revenue model with high scalability potential.",
    requirements: "Technical skills or technical co-founder, initial capital for development, domain expertise in target market",
    steps: [
      "Validate problem with 20+ customer interviews",
      "Build MVP with core features only",
      "Set up legal entity (LLC or C-Corp)",
      "Create privacy policy and terms of service",
      "Launch beta with early adopters",
      "Iterate based on feedback",
      "Scale marketing and sales"
    ],
    estimatedBudget: "$10K - $100K",
    timeline: "6-12 months to revenue",
    legalConsiderations: "Software licensing, data privacy (GDPR/CCPA), intellectual property protection, SaaS terms of service"
  },
  {
    name: "E-commerce Store",
    category: "Retail",
    description: "Sell physical or digital products online through your own store or marketplaces. Direct-to-consumer model with full control over branding.",
    requirements: "Product sourcing strategy, initial inventory budget, understanding of online marketing",
    steps: [
      "Research and validate product demand",
      "Source suppliers or manufacturers",
      "Choose platform (Shopify, WooCommerce)",
      "Register business and get tax ID",
      "Set up payment processing",
      "Create return and refund policies",
      "Launch with marketing campaign"
    ],
    estimatedBudget: "$5K - $50K",
    timeline: "2-4 months to launch",
    legalConsiderations: "Sales tax collection, product liability, return policies, consumer protection laws, import/export regulations"
  },
  {
    name: "Consulting Agency",
    category: "Services",
    description: "Offer expert advice and services in your area of expertise. Low overhead with immediate revenue potential.",
    requirements: "Deep expertise in a field, professional network, sales skills",
    steps: [
      "Define your niche and service offerings",
      "Create professional contracts and SOWs",
      "Set up business entity and insurance",
      "Build portfolio and case studies",
      "Network and get referrals",
      "Systematize delivery process",
      "Hire and scale team"
    ],
    estimatedBudget: "$1K - $10K",
    timeline: "2-6 weeks to first client",
    legalConsiderations: "Professional liability insurance, client contracts, non-compete agreements, data confidentiality"
  },
  {
    name: "Mobile App",
    category: "Technology",
    description: "Develop a mobile application for iOS and/or Android. Can be consumer-facing or B2B with various monetization models.",
    requirements: "Mobile development skills or team, app store accounts, UX/UI design",
    steps: [
      "Define app concept and target users",
      "Create wireframes and prototypes",
      "Develop MVP for one platform",
      "Set up app store developer accounts",
      "Create app privacy policy",
      "Beta test with real users",
      "Launch and iterate based on reviews"
    ],
    estimatedBudget: "$15K - $150K",
    timeline: "4-8 months to launch",
    legalConsiderations: "App store compliance, user data handling, in-app purchase terms, accessibility requirements, COPPA if targeting children"
  },
  {
    name: "Content Creator Business",
    category: "Media",
    description: "Build a business around creating valuable content - YouTube, podcast, newsletter, or blog. Monetize through ads, sponsorships, and products.",
    requirements: "Content creation skills, consistency, niche expertise, basic equipment",
    steps: [
      "Choose platform and niche",
      "Create content calendar",
      "Set up business entity",
      "Build audience consistently",
      "Monetize through multiple streams",
      "Create digital products or courses",
      "Build team for scaling"
    ],
    estimatedBudget: "$500 - $10K",
    timeline: "6-12 months to monetization",
    legalConsiderations: "Copyright and fair use, sponsorship disclosures (FTC), trademark protection, music licensing"
  },
  {
    name: "Franchise Business",
    category: "Retail",
    description: "Buy into an established franchise system. Lower risk with proven business model and brand recognition.",
    requirements: "Significant capital investment, management experience, willingness to follow systems",
    steps: [
      "Research franchise opportunities",
      "Review Franchise Disclosure Document (FDD)",
      "Secure financing",
      "Sign franchise agreement",
      "Complete training program",
      "Find and build out location",
      "Grand opening and ongoing operations"
    ],
    estimatedBudget: "$50K - $500K+",
    timeline: "3-6 months to open",
    legalConsiderations: "Franchise agreement review, territory rights, ongoing royalty obligations, operational compliance, termination clauses"
  }
];

export async function GET() {
  try {
    let paths = await db.select().from(businessPaths);
    
    if (paths.length === 0) {
      await db.insert(businessPaths).values(defaultPaths);
      paths = await db.select().from(businessPaths);
    }
    
    return NextResponse.json(paths);
  } catch (error) {
    console.error("Get paths error:", error);
    return NextResponse.json(
      { error: "Failed to fetch business paths" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const [path] = await db.insert(businessPaths).values(data).returning();
    return NextResponse.json(path);
  } catch (error) {
    console.error("Create path error:", error);
    return NextResponse.json(
      { error: "Failed to create business path" },
      { status: 500 }
    );
  }
}
