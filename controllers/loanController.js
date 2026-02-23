const Loan = require("../models/Loan");
const Book = require("../models/Book");
const getLoans = async (req, res, next) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.page) || 1;

    const count = await Loan.countDocuments();

    const loans = await Loan.find()
      .populate("user", "name email")
      .populate("book", "title")
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      total: count,
      page,
      pages: Math.ceil(count / pageSize),
      loans,
    });
  } catch (error) {
    next(error);
  }
};

const createLoan = async (req, res, next) => {
  try {
    const { bookId } = req.body;

    if (!bookId) {
      res.status(400);
      throw new Error("Book ID is required");
    }

    const book = await Book.findById(bookId);

    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }

    if (book.availableCopies <= 0) {
      res.status(400);
      throw new Error("No copies available");
    }

    const loan = await Loan.create({
      user: req.user._id,
      book: bookId,
    });

    book.availableCopies -= 1;
    await book.save();

    res.status(201).json(loan);
  } catch (error) {
    next(error);
  }
};


const updateLoan = async (req, res, next) => {
  try {
    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      res.status(404);
      throw new Error("Loan not found");
    }

    loan.returnDate = req.body.returnDate || loan.returnDate;

    const updatedLoan = await loan.save();

    res.json(updatedLoan);
  } catch (error) {
    next(error);
  }
};

const deleteLoan = async (req, res, next) => {
  try {
    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      res.status(404);
      throw new Error("Loan not found");
    }

    if (!loan.returned) {
      loan.returned = true;
      loan.returnDate = new Date();
      await loan.save();

      const book = await Book.findById(loan.book);
      book.availableCopies += 1;
      await book.save();
    }

    res.json({ message: "Book returned successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {getLoans,createLoan,updateLoan,deleteLoan};