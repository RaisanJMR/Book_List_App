// Book class:Represents a book
class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
  }
}
// UI class:to handle UI tasks
class UI {
  static displayBooks() {
    // //code without local storage
    // const StoredBooks = [
    //   {
    //     title: "Book One",
    //     author: "John Doe",
    //     isbn: 34454,
    //   },
    //   {
    //     title: "Book Two",
    //     author: "James Han",
    //     isbn: 10025,
    //   },
    // ];
    const books = Store.getBooks();

    books.forEach((book) => UI.addBookToList(book));
  }

  static addBookToList(book) {
    const list = document.querySelector("#book-list");
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.isbn}</td>
    <td><a href="#" class="btn btn-danger btn-sm delete">X</a></td>`;
    list.appendChild(row);
  }

  static deleteBook(el) {
    if (el.classList.contains("delete")) {
      el.parentElement.parentElement.remove();
    }
  }

  static showAlert(message, className) {
    const div = document.createElement("div");
    div.className = `alert alert-${className}`;
    div.appendChild(document.createTextNode(message));
    const container = document.querySelector(".container");
    const form = document.querySelector("#book-form");
    container.insertBefore(div, form);
    // Vanish in three seconds
    setTimeout(() => document.querySelector(".alert").remove(), 1500);
  }

  static clearFields() {
    document.querySelector("#title").value = "";
    document.querySelector("#author").value = "";
    document.querySelector("#isbn").value = "";
  }
}
// Store Class:Handles storage(local storage)
class Store {
  static getBooks() {
    let books;
    if (localStorage.getItem("books") === null) {
      books = [];
    } else {
      books = JSON.parse(localStorage.getItem("books"));
    }
    return books;
  }

  static addBook(book) {
    const books = Store.getBooks();
    books.push(book);
    localStorage.setItem("books", JSON.stringify(books));
  }

  static removeBook(isbn) {
    const books = Store.getBooks();

    books.forEach((book, index) => {
      if (book.isbn === isbn) {
        books.splice(index, 1);
      }
    });
    localStorage.setItem("books", JSON.stringify(books));
  }
}
// Event:Display Book
document.addEventListener("DOMContentLoaded", UI.displayBooks);

// Event:Add Book
const bookForm = document.querySelector("#book-form");
if (bookForm) {
  bookForm.addEventListener("submit", (e) => {
    // prevent default submit value
    e.preventDefault();
    // Get form values
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const isbn = document.querySelector("#isbn").value;

    // Validate
    if (title === "" || author === "" || isbn === "") {
      UI.showAlert("please fill the fields", "danger");
    } else {
      //   Instantiate Book
      const book = new Book(title, author, isbn);

      //   Add Book to UI
      UI.addBookToList(book);

      // Add book to Store
      Store.addBook(book);

      // Success Message
      UI.showAlert("Book added", "success");

      //   clear fields
      UI.clearFields();
    }
  });
}

// Event:Remove Book
const bookList = document.querySelector("#book-list");
if (bookList) {
  bookList.addEventListener("click", (e) => {
    // Remove book from store
    Store.removeBook(e.target.parentElement.previousElementSibling.textContent);
    UI.deleteBook(e.target);
    // Success Message
    UI.showAlert("Book removed", "info");
  });
}

// Export classes for testing
if (typeof module !== "undefined") {
  module.exports = {
    Book,
    UI,
    Store,
  };
}
