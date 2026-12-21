
const myLibrary = [];


function Book(title, author, pages, readStatus) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.readStatus = readStatus;
}

function addBookToLibrary(title, author, pages, readStatus) {
    const newBook = new Book(title, author, pages, readStatus);
    myLibrary.push(newBook);
    displayBooks();
}


function displayBooks() {
    const container = document.querySelector("#library");

    container.innerHTML = "";

    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        card.dataset.id = book.id;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = `Autori: ${book.author}`;

        const pages = document.createElement("p");
        pages.textContent = `Faqe: ${book.pages}`;

        const status = document.createElement("p");
        status.textContent = book.readStatus
            ? "E lexuar"
            : "Nuk është lexuar";

        const readButton = document.createElement("button");
        readButton.textContent = "Ndrysho statusin";

        readButton.addEventListener("click", () => {
            book.toggleRead();
            displayBooks();
        });

        // Butoni për fshirjen e librit
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove";

        deleteButton.addEventListener("click", () => {
            removeBook(book.id);
        });

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(status);
        card.appendChild(readButton);
        card.appendChild(deleteButton);

        container.appendChild(card);
    });
}

function removeBook(id) {
    const index = myLibrary.findIndex((book) => book.id === id);

    if (index !== -1) {
        myLibrary.splice(index, 1);
    }

    displayBooks();
}

Book.prototype.toggleRead = function () {
    this.readStatus = !this.readStatus;
};

addBookToLibrary("Harry Potter", "J.K. Rowling", 350, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, false);
