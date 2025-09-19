import Link from "next/link";
import Image from "next/image";
import { BookResponse } from "@/types/book";
import { notFound } from "next/navigation";

async function getBook(isbn: string): Promise<BookResponse> {
  const res = await fetch(`http://localhost:3000/api/books/${isbn}`, {
    cache: "no-store", // Always fetch fresh data
  });

  if (!res.ok) {
    if (res.status === 404) {
      notFound();
    }
    throw new Error("Failed to fetch book");
  }

  return res.json();
}

export default async function BookDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: isbn } = await params;
  const bookData = await getBook(isbn);
  const book = bookData.data;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Demo
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Book cover */}
            <div className="md:w-1/3 lg:w-1/4">
              <div className="aspect-[3/4] relative">
                <Image
                  src={book.coverUrl}
                  alt={`Cover of ${book.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
                  priority
                />
              </div>
            </div>

            {/* Book details */}
            <div className="md:w-2/3 lg:w-3/4 p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {book.title}
                </h1>
                <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center">
                    <span className="text-yellow-500 text-lg mr-1">⭐</span>
                    <span className="font-semibold text-lg">{book.rating}</span>
                    <span className="text-gray-500 ml-1">rating</span>
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {book.genre}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {book.publishedYear}
                  </div>
                  <div className="text-sm text-gray-600">Published</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {book.pages}
                  </div>
                  <div className="text-sm text-gray-600">Pages</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center col-span-2">
                  <div className="text-lg font-bold text-gray-900 break-all">
                    {book.isbn}
                  </div>
                  <div className="text-sm text-gray-600">ISBN</div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {book.description}
                </p>
              </div>

              {/* API Response */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Demo API Response
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  This shows the actual JSON response from the Next.js API
                  route, demonstrating how data is served from the local JSON
                  file:
                </p>
                <div className="text-sm text-gray-600 mb-2">
                  <code className="bg-white px-2 py-1 rounded">
                    GET /api/books/{book.isbn}
                  </code>
                </div>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto">
                  {JSON.stringify(bookData, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  try {
    const { id: isbn } = await params;
    const bookData = await getBook(isbn);
    const book = bookData.data;

    return {
      title: `${book.title} by ${book.author}`,
      description: book.description,
    };
  } catch {
    return {
      title: "Book Not Found",
    };
  }
}
