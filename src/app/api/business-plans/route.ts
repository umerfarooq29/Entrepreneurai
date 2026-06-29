import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { businessPlans } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const plans = await db.select().from(businessPlans).orderBy(desc(businessPlans.createdAt));
    return NextResponse.json(plans);
  } catch (error) {
    console.error("Get plans error:", error);
    return NextResponse.json(
      { error: "Failed to fetch business plans" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const [plan] = await db.insert(businessPlans).values(data).returning();
    return NextResponse.json(plan);
  } catch (error) {
    console.error("Create plan error:", error);
    return NextResponse.json(
      { error: "Failed to create business plan" },
      { status: 500 }
    );
  }
}
