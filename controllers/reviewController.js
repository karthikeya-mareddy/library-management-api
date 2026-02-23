const Review = require("../models/Review");
const getBookReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ book: req.params.id })
      .populate("user", "name");

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

const createReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || !comment) {
      res.status(400);
      throw new Error("Rating and comment required");
    }

    const review = await Review.create({
      user: req.user._id,
      book: req.params.id,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      res.status(404);
      throw new Error("Review not found");
    }

    review.rating = req.body.rating || review.rating;
    review.comment = req.body.comment || review.comment;

    const updated = await review.save();

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      res.status(404);
      throw new Error("Review not found");
    }

    await review.deleteOne();

    res.json({ message: "Review deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBookReviews,
  createReview,
  updateReview,
  deleteReview,
};



// Use this controller for Pagination and of Reviews Below is the URL to get the reviews of a book with pagination

// const Review = require("../models/Review");

// const getReviews = async (req, res) => {
//   try {
//     const page = Number(req.query.page) || 1;
//     const limit = Number(req.query.limit) || 5;

//     const bookId = req.params.bookId;

//     const skip = (page - 1) * limit;

//     console.log("PAGINATION CONTROLLER RUNNING");

//     const total = await Review.countDocuments({ book: bookId });

//     const reviews = await Review.find({ book: bookId })
//       .populate("user", "name")
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit);

//     res.status(200).json({
//       total,
//       page,
//       totalPages: Math.ceil(total / limit),
//       reviews,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const createReview = async (req, res, next) => {
//   try {
//     const { rating, comment } = req.body;

//     if (!rating || !comment) {
//       res.status(400);
//       throw new Error("Rating and comment required");
//     }

//     const existingReview = await Review.findOne({
//       user: req.user._id,
//       book: req.params.bookId,
//     });

//     if (existingReview) {
//       res.status(400);
//       throw new Error("You have already reviewed this book");
//     }

//     const review = await Review.create({
//       user: req.user._id,
//       book: req.params.bookId,
//       rating,
//       comment,
//     });

//     res.status(201).json(review);
//   } catch (error) {
//     next(error);
//   }
// };

// const updateReview = async (req, res, next) => {
//   try {
//     const review = await Review.findById(req.params.reviewId);

//     if (!review) {
//       res.status(404);
//       throw new Error("Review not found");
//     }

//     if (
//       review.user.toString() !== req.user._id.toString() &&
//       req.user.role !== "admin"
//     ) {
//       res.status(403);
//       throw new Error("Not authorized to update this review");
//     }

//     review.rating = req.body.rating || review.rating;
//     review.comment = req.body.comment || review.comment;

//     const updated = await review.save();

//     res.json(updated);
//   } catch (error) {
//     next(error);
//   }
// };

// const deleteReview = async (req, res, next) => {
//   try {
//     const review = await Review.findById(req.params.reviewId);

//     if (!review) {
//       res.status(404);
//       throw new Error("Review not found");
//     }

//     if (
//       review.user.toString() !== req.user._id.toString() &&
//       req.user.role !== "admin"
//     ) {
//       res.status(403);
//       throw new Error("Not authorized to delete this review");
//     }

//     await review.deleteOne();

//     res.json({ message: "Review deleted" });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = {
//   getReviews,
//   createReview,
//   updateReview,
//   deleteReview,
// };