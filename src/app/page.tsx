import Link from "next/link";
import Image from "next/image";
import { BooksResponse } from "@/types/book";

async function getBooks(): Promise<BooksResponse> {
  const res = await fetch("http://localhost:3000/api/books", {
    cache: "no-store", // Always fetch fresh data
  });

  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }

  return res.json();
}

export default async function Home() {
  const booksData = await getBooks();
  const books = booksData.data;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📚 Next.js API Routes Example
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            A demonstration of {booksData.count} books served from a local JSON
            file
          </p>
          <p className="text-gray-500">
            Example showing Next.js API Routes with static data
          </p>
        </div>

        {/* API Info at top */}
        <div className="mb-12 text-center">
          <div className="inline-block bg-white rounded-lg shadow-md p-6 max-w-2xl">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Demo API Endpoints
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              This example demonstrates Next.js API routes reading from{" "}
              <code className="bg-gray-100 px-1 py-0.5 rounded text-xs">
                data/books.json
              </code>
            </p>
            <div className="text-sm text-gray-600 space-y-2">
              <p>
                <code className="bg-gray-100 px-2 py-1 rounded">
                  GET /api/books
                </code>{" "}
                - Returns all {booksData.count} books from JSON file
              </p>
              <p>
                <code className="bg-gray-100 px-2 py-1 rounded">
                  GET /api/books/[isbn]
                </code>{" "}
                - Returns specific book by ISBN lookup
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {books.map((book) => (
            <Link
              key={book.id}
              href={`/books/${book.isbn}`}
              className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                  src={book.coverUrl}
                  alt={`Cover of ${book.title}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-xs mb-2">by {book.author}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{book.genre}</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">⭐</span>
                    {book.rating}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
