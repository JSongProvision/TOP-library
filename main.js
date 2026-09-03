const myLibrary = [];

function Book(title, author, isbn13, publishDate, isRead) {
    this.uuid = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.isbn13 = isbn13;
    this.publishDate = publishDate;
    this.isRead = isRead;
}

function addBookToLibrary (title,author,isbn13,publishDate,isRead) {
    myLibrary.push(new Book(title,author,isbn13,publishDate,isRead));
}

// listener to submit modal form to add a new book
const form = document.querySelector("#book-form");

form.addEventListener('submit',(event) => {
    event.preventDefault();
    const title = document.querySelector("#title-input").value;
    const author = document.querySelector("#author-input").value;
    const isbn13 = document.querySelector("#isbn13-input").value;
    const datePublished = document.querySelector("#date-published-input").value;
    const isRead = document.querySelector("#is-read-toggle").checked;

    addBookToLibrary(title,author,isbn13,datePublished, isRead);

    const modalInstance = bootstrap.Modal.getInstance(document.querySelector('.book-form'));
    modalInstance.hide();

    form.reset();
    renderTable(myLibrary);
});

function createBookRow(book, onDelete, onToggleRead){
        const bookRow = document.createElement("tr");
        bookRow.classList.add("book-row");
        
        const uuidCell = document.createElement("td")
        uuidCell.textContent = book.uuid;

        const titleCell = document.createElement("td");
        titleCell.textContent = book.title;

        const authorCell = document.createElement("td");
        authorCell.textContent = book.author;

        const isbn13Cell = document.createElement("td");
        isbn13Cell.textContent = book.isbn13;

        const datePublishedCell = document.createElement("td");
        datePublishedCell.textContent = book.publishDate;

        const actionsCell = document.createElement("td");

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-danger btn-sm me-2";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", onDelete);

        const toggleReadBtn = document.createElement("button");
        toggleReadBtn.className = book.isRead ? "btn btn-success btn-sm" : "btn btn-secondary btn-sm";
        toggleReadBtn.textContent = book.isRead ? "Read" : "Unread";
        
        toggleReadBtn.addEventListener("click", onToggleRead);

        actionsCell.append(deleteBtn, toggleReadBtn);
        bookRow.append(uuidCell, titleCell, authorCell, isbn13Cell, datePublishedCell, actionsCell);

        return bookRow;
};

function renderTable(library) {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";
    
    const fragment = document.createDocumentFragment();

    library.forEach(book => {
        const row = createBookRow(book, () => {
            const index = myLibrary.findIndex(item => item.id && item.uuid === book.uuid);
            if (index !== -1) myLibrary.splice(index, 1);
            renderTable(myLibrary);
            },
            () => {
                book.isRead = !book.isRead;
                renderTable(myLibrary);
            }
        );
    
        fragment.appendChild(row);
    });

    tbody.appendChild(fragment);
};