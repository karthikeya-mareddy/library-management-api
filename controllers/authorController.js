const Author = require("../models/Author");
exports.getAuthors = async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.page) || 1;

  const count = await Author.countDocuments();
  const authors = await Author.find()
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({
    total: count,
    page,
    pages: Math.ceil(count / pageSize),
    authors,
  });
};


exports.getAuthorById = async (req, res) => {
  const author = await Author.findById(req.params.id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  res.json(author);
};


exports.createAuthor = async (req, res) => {
  const { name, bio, dateOfBirth, nationality } = req.body;

  if (!name || !bio) {
    return res.status(400).json({ message: "Name and bio are required" });
  }

  const author = await Author.create({
    name,
    bio,
    dateOfBirth,
    nationality,
  });

  res.status(201).json(author);
};


exports.updateAuthor = async (req, res) => {
  const author = await Author.findById(req.params.id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  author.name = req.body.name || author.name;
  author.bio = req.body.bio || author.bio;
  author.dateOfBirth = req.body.dateOfBirth || author.dateOfBirth;
  author.nationality = req.body.nationality || author.nationality;

  const updatedAuthor = await author.save();

  res.json(updatedAuthor);
};


exports.deleteAuthor = async (req, res) => {
  const author = await Author.findById(req.params.id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  await author.deleteOne();

  res.json({ message: "Author deleted successfully" });
};