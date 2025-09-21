import { Book } from "./book.model";

export interface Category {
  id: number;
  name: string;
  books: Book[];   // حتى لو فاضي لازم نكتبه
}
