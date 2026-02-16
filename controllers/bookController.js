const Book = require("../models/bookModel");

exports.addBook = async (req, res) => {
    const { title, author, isbn, available } = req.body;

    const book = await Book.create({
        title,
        author,
        isbn,
        available
    });

    res.json(book);
};

exports.getAvailableBooks = async (req, res) => {

    const books = await Book.find({ available: true })
        .sort({ createdAt: -1 });

    res.json(books);
};
