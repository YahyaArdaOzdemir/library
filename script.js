const myLibrary = [];

function Book(title, author, pages, read) {
    if(!new.target) {
        throw Error ("forgot to add new");
    }
    this.id = crypto.randomUUID();

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
        return `The ${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`;
    };
}

function addBookToLibrary(title, author, pages, read) {

    const book = new Book(title, author, pages, read);

    myLibrary.push(book);
}

addBookToLibrary("Hobbit", "Michael Jackson", 334, "not yet read");