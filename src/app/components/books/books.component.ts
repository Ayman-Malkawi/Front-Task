import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class BooksComponent implements OnInit {
  books: Book[] = [];

  // الكتاب الجديد/المعدل
  newBook: Book = {
    id: 0,
    title: '',
    author: '',
    description: '',
    publishedDate: new Date().toISOString(),
    categories: []
  };

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  // 🟢 جلب كل الكتب
  loadBooks(): void {
    this.bookService.getBooks().subscribe((data: Book[]) => {
      this.books = data;
    });
  }

  // 🟢 إضافة كتاب
  addBook(): void {
    const bookToSend: Book = {
      id: 0,
      title: this.newBook.title,
      author: this.newBook.author,
      description: this.newBook.description,
      publishedDate: new Date().toISOString().split('T')[0],
      categories: []
    };

    console.log("📤 Sending:", JSON.stringify(bookToSend));

    this.bookService.addBook(bookToSend as Book).subscribe({
      next: (data) => {
        console.log("✅ Book added:", data);
        this.books.push(data);
        this.resetForm();
      },
      error: (err: any) => console.error("❌ Error adding book:", err)
    });
  }

  // 🟠 تعديل كتاب
  editBook(book: Book): void {
    this.newBook = { ...book }; // نسخ البيانات للفورم
  }

  updateBook(): void {
    this.bookService.updateBook(this.newBook.id, this.newBook).subscribe({
      next: (data) => {
        console.log("✏️ Book updated:", data);
        const index = this.books.findIndex(b => b.id === data.id);
        if (index !== -1) {
          this.books[index] = data;
        }
        this.resetForm();
      },
      error: (err: any) => console.error("❌ Error updating book:", err)
    });
  }

  deleteBook(id: number): void {
    if (confirm("Are you sure you want to delete this book?")) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          console.log(" Book deleted:", id);
          this.books = this.books.filter(b => b.id !== id);
        },
        error: (err: any) => console.error("❌ Error deleting book:", err)
      });
    }
  }

  // ♻️ تفريغ الفورم
  resetForm(): void {
    this.newBook = {
      id: 0,
      title: '',
      author: '',
      description: '',
      publishedDate: new Date().toISOString(),
      categories: []
    };
  }
}
