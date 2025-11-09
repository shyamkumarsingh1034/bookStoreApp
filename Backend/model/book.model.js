// model/book.model.js
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, default: 0 },
  category: { type: String, default: "" },
  image: { type: String, default: "" },
  title: { type: String, default: "" },
}, { timestamps: true });

const Book = mongoose.model("Book", bookSchema);
export default Book;
