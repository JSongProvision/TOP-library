const myLibrary = [];

function Book(title,author,isbn13,publishDate) {
    this.uuid = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.isbn13 = isbn13;
    this.publishDate = publishDate;
}

function addBookToLibrary (title,author,isbn13,publishDate) {
    myLibrary.push(new Book(title,author,isbn13,publishDate));
}

// listener to submit modal form to add a new book
const form = document.querySelector("#book-form");

form.addEventListener('submit',(event) => {
    event.preventDefault();
    const title = document.querySelector("#title-input").value;
    const author = document.querySelector("#author-input").value;
    const isbn13 = document.querySelector("#isbn13-input").value;
    const datePublished = document.querySelector("#date-published-input").value;

    addBookToLibrary(title,author,isbn13,datePublished);

    form.reset();

    const modalInstance = bootstrap.Modal.getInstance(document.querySelector('.book-form'));
    modalInstance.hide();
});