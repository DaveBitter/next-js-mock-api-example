export interface Book {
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

export interface BooksResponse {
  success: boolean;
  count: number;
  data: Book[];
}

export interface BookResponse {
  success: boolean;
  data: Book;
}
