import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose"; 

export async function GET() {
  try {
    
    await connectDB();

    return NextResponse.json({
      success: true,
      message: "Connected to MongoDB successfully!",
      data: { status: "healthy" },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to MongoDB",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}