import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Destination } from "@/models";

export async function GET() {
  try {
    await connectDB();

    const destinations = await Destination.find({ isPublished: true })
      .sort({ ratingAverage: -1 })
      .limit(3)
      .select("title city country thumbnail ratingAverage reviewCount estimatedBudget slug")
      .lean();

    return NextResponse.json({ destinations }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch featured destinations:", error);
    return NextResponse.json(
      { error: "Failed to fetch featured destinations" },
      { status: 500 }
    );
  }
}