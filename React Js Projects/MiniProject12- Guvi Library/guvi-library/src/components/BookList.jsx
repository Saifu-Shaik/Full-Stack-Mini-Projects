import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookCard from "./BookCard";

const BookList = () => {
  const { state } = useContext(BookContext);

  return (
    <div className="book-list">
      {state.books.map(book => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookList;
