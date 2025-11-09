// controller/book.controller.js
import Book from "../model/book.model.js";

export const getBook = async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json(books);
  } catch (error) {
    console.error("getBook error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
