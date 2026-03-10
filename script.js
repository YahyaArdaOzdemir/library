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

Book.prototype.toggle = function(){
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {

    const book = new Book(title, author, pages, read);

    myLibrary.push(book);
}

addBookToLibrary("Beat it", "Michael Jackson", 334, false);
addBookToLibrary("Pick it Up", "Death", 80, true);

const library = document.querySelector(".library");

function libraryDisplay(){
    library.textContent = "";
    for(const book of myLibrary){
        const div = document.createElement("div");
        div.classList.add("book-card");

        const title = document.createElement("h1");
        title.textContent = book.title;
        const author = document.createElement("h2");
        author.textContent = "Written by: " + book.author;
        const pages = document.createElement("h3");
        pages.textContent = `${book.pages} pages`;
        const read = document.createElement("p");
        read.textContent = (book.read ? "Read" : "Not read yet");

        div.append(title, author, pages, read);
        library.appendChild(div);

        div.dataset.id = book.id;

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-button");
        deleteButton.textContent = "Remove Book";

        deleteButton.addEventListener("click", () => {
            
            myLibrary.splice(myLibrary.findIndex(function(book){
                return book.id == div.dataset.id;
            }), 1);
            libraryDisplay();
        });
        div.appendChild(deleteButton);

        const readButton = document.createElement("button");
        readButton.classList.add("read-button");
        readButton.textContent = "Book Status";

        readButton.addEventListener("click", () => {
            
            const choose = myLibrary.findIndex(book => book.id == div.dataset.id);

            myLibrary[choose].toggle();
            libraryDisplay();
        });
        div.appendChild(readButton);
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

const form = document.querySelector("form");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);
    libraryDisplay();
    dialog.close();
    form.reset();
});