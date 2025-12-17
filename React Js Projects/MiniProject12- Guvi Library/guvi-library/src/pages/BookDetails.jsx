import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { BookContext } from "../context/BookContext";

const BookDetails = () => {
  const { id } = useParams();
  const { state } = useContext(BookContext);

  const book = state.books.find(book => book.id === id || book.id.toString() === id);

  if (!book) return <p>Book not found</p>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Year: {book.year}</p>
    </div>
  );
};

export default BookDetails;
