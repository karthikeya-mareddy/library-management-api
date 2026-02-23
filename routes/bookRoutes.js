const express = require("express");
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  uploadBookCover
} = require("../controllers/bookController");

const { protect, adminOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const reviewRoutes = require("./reviewRoutes");

const router = express.Router();

// Public routes
router.get("/", getBooks);
router.get("/:id", getBookById);
router.use("/:id/reviews", reviewRoutes);

// Protected routes
router.post("/", protect, adminOnly, createBook);
router.put("/:id", protect, adminOnly, updateBook);
router.delete("/:id", protect, adminOnly, deleteBook);
router.patch("/:id/upload-cover",protect,upload.single("cover"),uploadBookCover);
module.exports = router;


// Use this for Pagination and of Reviews Below is the URL to get the reviews of a book with pagination
// http://localhost:5000/api/books/69986712d6886b6d25e02203/reviews?page=1&limit=2
// const express = require("express");
// const {
//   getBooks,
//   getBookById,
//   createBook,
//   updateBook,
//   deleteBook,
//   uploadBookCover
// } = require("../controllers/bookController");

// const { protect, adminOnly } = require("../middleware/authMiddleware");
// const upload = require("../middleware/uploadMiddleware");
// const reviewRoutes = require("./reviewRoutes");

// const router = express.Router();

// // Public routes
// router.get("/", getBooks);
// router.get("/:id", getBookById);
// router.use("/:bookId/reviews", reviewRoutes);

// // Protected routes
// router.post("/", protect, adminOnly, createBook);
// router.put("/:id", protect, adminOnly, updateBook);
// router.delete("/:id", protect, adminOnly, deleteBook);
// router.patch("/:id/upload-cover",protect,upload.single("cover"),uploadBookCover);
// module.exports = router;