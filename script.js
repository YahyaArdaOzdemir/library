function Book(title, author, pages, read) {
    if(!new.target) {
        throw Error ("forgot to add new");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
        return `The ${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`;
    };
}