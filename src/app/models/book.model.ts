import { Category } from "./category.model";

export interface Book {
  id: number;
  title: string;
  author: string;
  publishedDate: string; 
  description?: string;
  categories: Category[];
}
