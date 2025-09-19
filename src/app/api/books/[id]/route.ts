import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const filePath = path.join(process.cwd(), "data", "books.json");
    const fileContents = fs.readFileSync(filePath, "utf8");
    const books = JSON.parse(fileContents);

    const book = books.find((book: any) => book.isbn === id);

    if (!book) {
      return NextResponse.json(
        {
          success: false,
          error: `Book with ISBN ${id} not found`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: book,
    });
  } catch (error) {
    console.error("Error reading books data:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch book",
      },
      { status: 500 }
    );
  }
}
