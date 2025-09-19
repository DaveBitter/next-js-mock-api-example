# Next.js API Routes Demo 📚

A demonstration of Next.js API Routes serving data from a local JSON file. This example shows how to build REST APIs with Next.js App Router and TypeScript, featuring a complete book library with 100 real books.

## ✨ Features

- **Next.js 15** with App Router and TypeScript
- **API Routes** serving data from local JSON file
- **Server-side rendering** with async/await data fetching
- **Dynamic routing** with ISBN-based URLs
- **Image optimization** with Next.js Image component
- **Responsive design** with Tailwind CSS
- **Error handling** with custom 404 pages
- **Real book data** with cover images from OpenLibrary

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd next-js-mock-api-example
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── books/
│   │   │       ├── route.ts          # GET /api/books
│   │   │       └── [id]/
│   │   │           └── route.ts      # GET /api/books/[isbn]
│   │   ├── books/
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # Book detail page
│   │   │       └── not-found.tsx     # 404 page
│   │   ├── page.tsx                  # Homepage
│   │   └── layout.tsx                # Root layout
│   └── types/
│       └── book.ts                   # TypeScript interfaces
├── data/
│   └── books.json                    # Book dataset (100 books)
├── next.config.js                    # Next.js configuration
└── README.md
```

## 🔌 API Endpoints

### Get All Books

```http
GET /api/books
```

**Response:**

```json
{
  "success": true,
  "count": 100,
  "data": [...]
}
```

### Get Book by ISBN

```http
GET /api/books/9780061120084
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "isbn": "9780061120084",
    "publishedYear": 1960,
    "genre": "Fiction",
    "description": "A gripping, heart-wrenching...",
    "coverUrl": "https://covers.openlibrary.org/b/isbn/9780061120084-M.jpg",
    "pages": 376,
    "rating": 4.28
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Book with ISBN 9999999999999 not found"
}
```

## 🎯 What This Demo Shows

### 1. **Next.js API Routes**

- Creating RESTful APIs with Next.js
- File-based routing for APIs (`/api/books/route.ts`)
- Dynamic API routes (`/api/books/[id]/route.ts`)
- Proper error handling and HTTP status codes

### 2. **Data Management**

- Reading from local JSON files
- Data validation and type safety with TypeScript
- Search/filter functionality (by ISBN)

### 3. **Full-Stack Integration**

- Server-side data fetching in React components
- Client-side navigation with Next.js Link
- Image optimization with remote images

### 4. **Modern Next.js Features**

- App Router (Next.js 13+)
- Server Components
- TypeScript throughout
- Tailwind CSS styling

## 📖 Book Data

The demo includes 100 real books with:

- **Accurate metadata**: titles, authors, publication years, genres
- **Real ISBNs**: actual book identifiers
- **Cover images**: sourced from OpenLibrary.org
- **Descriptions**: book summaries and details
- **Ratings**: average reader ratings

## 🛠️ Technical Details

### TypeScript Interfaces

```typescript
interface Book {
  id: number;
  title: string;
  author: string;
  publishedYear: number;
  genre: string;
  isbn: string;
  description: string;
  coverUrl: string;
  pages: number;
  rating: number;
}
```

### API Route Example

```typescript
// src/app/api/books/route.ts
export async function GET() {
  const filePath = path.join(process.cwd(), "data", "books.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const books = JSON.parse(fileContents);

  return NextResponse.json({
    success: true,
    count: books.length,
    data: books,
  });
}
```

### Next.js Configuration

```javascript
// next.config.js
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
        pathname: "/b/isbn/**",
      },
    ],
  },
};
```

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

This app can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- Any platform supporting Node.js

The JSON data file will be included in the build, making this a completely self-contained demo.

## 🎨 UI Features

- **Responsive grid layout** for book cards
- **Hover animations** and transitions
- **Image optimization** with lazy loading
- **Typography** with custom fonts (Geist)
- **Dark mode ready** Tailwind classes
- **Accessible** navigation and interactions

## 📚 Learning Resources

This demo covers several Next.js concepts:

- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [App Router](https://nextjs.org/docs/app)
- [Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Image Optimization](https://nextjs.org/docs/app/api-reference/components/image)
- [Dynamic Routes](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)

## 🤝 Contributing

This is a demo project, but feel free to:

- Add more books to the dataset
- Implement additional API features (search, filtering)
- Improve the UI/UX
- Add more error handling

## 📝 License

This project is for educational purposes. Book data and cover images are used for demonstration only.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
