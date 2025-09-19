import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "data", "books.json");
    const fileContents = fs.readFileSync(filePath, "utf8");
    const books = JSON.parse(fileContents);

    return NextResponse.json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    console.error("Error reading books data:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch books",
      },
      { status: 500 }
    );
  }
}
