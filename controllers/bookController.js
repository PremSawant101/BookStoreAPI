const Book = require("../models/Book");

// Show all books
exports.getBooks = async (req, res) => {
    const books = await Book.find();
    res.render("index", { books });
};

// Add form
exports.addForm = (req, res) => {
    res.render("add");
};

// Insert book
exports.addBook = async (req, res) => {
    const { title, author, price } = req.body;

    await Book.create({ title, author, price });
    res.redirect("/");
};

// Delete
exports.deleteBook = async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect("/");
};

// Edit form
exports.editForm = async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render("edit", { book });
};

// Update
exports.updateBook = async (req, res) => {
    const { title, author, price } = req.body;

    await Book.findByIdAndUpdate(req.params.id, {
        title,
        author,
        price
    });

    res.redirect("/");
};


// const { response } = require("express")
// const userModel = require("../models/userModel")

// const add = async (req, res) => {
//     const data = await userModel.create(req.body)
//     res.send(data)
// }

// module.exports = add