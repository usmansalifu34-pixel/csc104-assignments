class book{
    constructor(title,author,year,available){
        this.title = title
        this.author  = author
        this.year = year
        this.available = available
    }
}
class library{
    constructor(){
        this.books = new Set()
    }
    addbook(book){
        this.books.add(book)
        console.log("Your book has been added")
    }
    borrow(book){
        if(book.available===true){
            console.log(`You have borrowed ${book.title}`)
            book.available = false
            this.books.delete(book)
        }
        else{
            console.log(`this book is not available`)
        }
    }
    returnbook(book){
        this.books.add(book)
        console.log(`You have returned "${book.title}"`)
        book.available = true
    }
    listall(){
        for(const book of this.books){
            console.log(`We have: "${book.title}"`)
        }
    }
}
let lib = new library()
let book1 = new book("oliver twist", "charles dickens", 1968, true)
lib.addbook(book1)
lib.borrow(book1)
let book2 = new book("one piece","eichiro oda",1997,true)
lib.addbook(book2)
lib.listall()
lib.returnbook(book1)

