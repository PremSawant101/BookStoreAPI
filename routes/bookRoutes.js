const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");

router.get("/", bookController.getBooks);
router.get("/add", bookController.addForm);
router.post("/add", bookController.addBook);
router.get("/delete/:id", bookController.deleteBook);
router.get("/edit/:id", bookController.editForm);
router.post("/update/:id", bookController.updateBook);

module.exports = router;


// const express = require('express');
// require('mongoose');
// const add = require('../controllers/userController');
// const router = express.Router()

// router.post("/", add)

// module.exports = router

