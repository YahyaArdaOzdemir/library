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
        return `The ${this.title} by ${this.author}, ${this.pages} pages, ` + (this.read ? "read" : "not read yet");
    };
}

function addBookToLibrary(title, author, pages, read) {

    const book = new Book(title, author, pages, read);

    myLibrary.push(book);
}

addBookToLibrary("Beat it", "Michael Jackson", 334, false);
addBookToLibrary("Pick it Up", "Death", 80, true);

const library = document.querySelector(".library");

function libraryDisplay(){
    for(const book of myLibrary){
        const div = document.createElement("div");
        div.classList.add("book-card");
        
        div.textContent = `${book.title} by ${book.author}`;

        library.appendChild(div);
    }
}
libraryDisplay();

const dialog = document.querySelector("dialog");
const addBook = document.querySelector("#addBook");
const nevermind = document.querySelector("#nevermind");

addBook.addEventListener("click", () => {
    dialog.showModal();
});

nevermind.addEventListener("click", () => {
    dialog.close();
});

const submit = document.querySelector("#submit");

submit.addEventListener("click", noSubmitting)

function noSubmitting(event){
    event.preventDefault();
}