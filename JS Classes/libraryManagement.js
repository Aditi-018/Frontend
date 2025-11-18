class Book {
    constructor(title, author, ISBN, isIssued = false) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;
        this.isIssued = isIssued;
    }

    issueBook() {
        if (!this.isIssued) {
            this.isIssued = true;
            console.log(`${this.title} is issued.`);
        } else {
            console.log(`${this.title} is already issued.`);
        }
    }

    returnBook() {
        this.isIssued = false;
        console.log(`${this.title} is returned.`);
    }
}

const books = [
    new Book("Harry Potter", "J.K. Rowling", "HP01"),
    new Book("Atomic Habits", "James Clear", "AH02"),
    new Book("The Alchemist", "Paulo Coelho", "AL03")
];

// Display available books
console.log("Available Books:");
books
    .filter(book => !book.isIssued)
    .forEach(book => console.log(`${book.title} - ${book.ISBN}`));

// Issue a book using ISBN
function issueByISBN(isbn) {
    const book = books.find(b => b.ISBN === isbn);
    if (book) book.issueBook();
    else console.log("Book not found.");
}

issueByISBN("AH02");
