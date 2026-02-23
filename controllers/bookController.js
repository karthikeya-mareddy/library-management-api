const { get } = require("mongoose");
const Book = require("../models/Book");
const getBooks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, title, author, category } = req.query;

    const query = {};

    if (title) {
      query.title = { $regex: title, $options: "i" };
    }
    if (author) {
      query.author = { $regex: author, $options: "i" };
    }
    if (category) {
      query.category = { $regex: category, $options: "i" };
    }

    const books = await Book.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Book.countDocuments(query);

    res.status(200).json({
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      books,
    });
  } catch (error) {
    next(error);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};


const createBook = async (req, res, next) => {
  try {
    const { title, author, category, publishedYear, availableCopies } = req.body;

    if (!title || !author) {
      res.status(400);
      throw new Error("Title and Author are required");
    }

    const book = await Book.create({
      title,
      author,
      category,
      publishedYear,
      availableCopies,
    });

    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};


const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }

    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updatedBook);
  } catch (error) {
    next(error);
  }
};


const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }

    await book.deleteOne();

    res.status(200).json({ message: "Book removed successfully" });
  } catch (error) {
    next(error);
  }
};


const uploadBookCover = async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  book.coverImage = `/uploads/${req.file.filename}`;
  await book.save();

  res.json({
    message: "Cover uploaded successfully",
    coverImage: book.coverImage,
  });
};

module.exports = {getBooks,getBookById,createBook,updateBook,deleteBook,uploadBookCover};