
let bookForm = document.getElementById("bookForm");

let bookTitle = document.getElementById("bookTitle");
let bookAuthor = document.getElementById("bookAuthor");
let bookCategory = document.getElementById("bookCategory");
let bookYear = document.getElementById("bookYear");
let bookImage = document.getElementById("bookImage");
let bookStatus = document.getElementById("bookStatus");

let bookContainer = document.getElementById("bookContainer");
let searchInput = document.getElementById("searchInput")
let filterInput = document.getElementById("filterInput")


let books = JSON.parse(localStorage.getItem("books")) || [];



bookForm.addEventListener("submit", function(event) {

    event.preventDefault();

    

    let book = {
        id: Date.now(),
        title: bookTitle.value.trim(),
        author: bookAuthor.value.trim(),
        category: bookCategory.value.trim(),
        year: Number(bookYear.value),
        image: bookImage.value.trim(),
        status: bookStatus.value
    };


    books.push(book);


    localStorage.setItem("books", JSON.stringify(books));


    displayBooks();


    bookForm.reset();

});



function displayBooks(bookList = books) {

    bookContainer.innerHTML = "";

    if (bookList.length === 0) {

        bookContainer.textContent = books.length === 0
        "no book in your libery yet ";

        return;
    }

    bookList.forEach(function(book) {

        let bookCard = document.createElement("div");

        let title = document.createElement("h3");
        title.textContent = book.title;

        let author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        let category = document.createElement("p");
        category.textContent = "Category: " + book.category;

        let year = document.createElement("p");
        year.textContent = "Year: " + book.year;

        let status = document.createElement("p");
        status.textContent = "Status: " + book.status;
        
        let statusButton = document.createElement("button")

        let deleteButton = document.createElement("button")
        deleteButton.textContent = "Delete Book"

        deleteButton.addEventListener("click", function () {
            let bookIndex = books.findIndex(function(item){
                return item.id === book.id
            })
            books.splice(bookIndex, 1)
            localStorage.setItem("books",JSON.stringify(books))
            displayBooks()
        })

        if (book.status === "Available"){
            statusButton.textContent ="Borrow Book"
        }else{
            statusButton.textContent = "Return Book"
        }
        statusButton.addEventListener("click",function () {
            if (book.status === "Available"){
                book.status = "Borrowed"
            }else{
                book.status = "Available"
            }
            localStorage.setItem("books",JSON.stringify(books))

            displayBooks()
        })

        if (book.image) {
            let image = document.createElement("img");
            image.src = book.image;
            image.alt = book.title;
            image.className = "book-image";
            bookCard.appendChild(image);
        }

        bookCard.appendChild(title);
        bookCard.appendChild(author);
        bookCard.appendChild(category);
        bookCard.appendChild(year);
        bookCard.appendChild(status);
        bookCard.appendChild(statusButton);
        bookCard.appendChild(deleteButton);

        bookContainer.appendChild(bookCard);

    });

}

displayBooks();

searchInput.addEventListener("input", function () {
    let searchTerm = searchInput.value.toLowerCase() .trim()
    let filteredBooks = books.filter(function (book) {
        return book. title.toLowerCase().includes(searchTerm) || book.author.toLowerCase().includes(searchTerm)


    })   
    displayBooks(filteredBooks)
})

filterInput .addEventListener("change", function () {
    let filterValue = filterInput.value
    let filteredBooks =books.filter(function (book) {
        return filterValue === "all" ||
               book.category ===filterValue ||
               book.status === filterValue
        
    })
    displayBooks(filteredBooks)
})