import React, { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookCard from "./BookCard";

const SearchBar = () => {
  const { state } = useContext(BookContext);
  const [query, setQuery] = useState("");

  const filteredBooks = state.books.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search books..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div>
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
