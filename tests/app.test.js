const { Book, UI, Store } = require('../jsfile/app.js');

describe('Book Class', () => {
  test('should create a book object', () => {
    const book = new Book('Book Title', 'Author', '12345');
    expect(book.title).toBe('Book Title');
    expect(book.author).toBe('Author');
    expect(book.isbn).toBe('12345');
  });
});

describe('Store Class', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('should get books from local storage', () => {
    const books = Store.getBooks();
    expect(books).toEqual([]);
  });

  test('should add a book to local storage', () => {
    const book = new Book('Book One', 'John Doe', '12345');
    Store.addBook(book);
    const books = Store.getBooks();
    expect(books).toHaveLength(1);
    expect(books[0]).toEqual(book);
  });

  test('should remove a book by ISBN', () => {
    const book1 = new Book('Book One', 'John Doe', '12345');
    const book2 = new Book('Book Two', 'Jane Doe', '67890');
    Store.addBook(book1);
    Store.addBook(book2);

    Store.removeBook('12345');
    const books = Store.getBooks();
    expect(books).toHaveLength(1);
    expect(books[0].isbn).toBe('67890');
  });
});

describe('UI Class', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="container">
        <form id="book-form">
            <input id="title" value="" />
            <input id="author" value="" />
            <input id="isbn" value="" />
        </form>
        <table class="table">
            <tbody id="book-list"></tbody>
        </table>
      </div>
    `;
    localStorage.clear();
  });

  test('should add book to list', () => {
    const book = new Book('Book One', 'John Doe', '12345');
    UI.addBookToList(book);
    const list = document.querySelector('#book-list');
    expect(list.children.length).toBe(1);
    expect(list.children[0].innerHTML).toContain('Book One');
    expect(list.children[0].innerHTML).toContain('John Doe');
    expect(list.children[0].innerHTML).toContain('12345');
  });

  test('should delete book from list', () => {
    const book = new Book('Book One', 'John Doe', '12345');
    UI.addBookToList(book);
    const deleteBtn = document.querySelector('.delete');
    UI.deleteBook(deleteBtn);
    const list = document.querySelector('#book-list');
    expect(list.children.length).toBe(0);
  });

  test('should show alert', () => {
    jest.useFakeTimers();
    UI.showAlert('Test Message', 'success');
    const alert = document.querySelector('.alert');
    expect(alert).not.toBeNull();
    expect(alert.textContent).toBe('Test Message');
    expect(alert.classList.contains('alert-success')).toBe(true);

    jest.runAllTimers();
    expect(document.querySelector('.alert')).toBeNull();
    jest.useRealTimers();
  });

  test('should clear fields', () => {
    document.querySelector('#title').value = 'Test';
    document.querySelector('#author').value = 'Test';
    document.querySelector('#isbn').value = 'Test';

    UI.clearFields();

    expect(document.querySelector('#title').value).toBe('');
    expect(document.querySelector('#author').value).toBe('');
    expect(document.querySelector('#isbn').value).toBe('');
  });
});
