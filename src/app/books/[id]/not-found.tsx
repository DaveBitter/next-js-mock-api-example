import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-4">📚</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Book Not Found
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          The book ISBN you're looking for doesn't exist in our demo dataset.
        </p>
        <Link
          href="/"
          className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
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
    </div>
  );
}
