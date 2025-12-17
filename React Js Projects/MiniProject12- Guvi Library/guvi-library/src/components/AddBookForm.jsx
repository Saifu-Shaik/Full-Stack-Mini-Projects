import React, { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";
import { v4 as uuidv4 } from "uuid";

const AddBookForm = () => {
  const { dispatch } = useContext(BookContext);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "ADD_BOOK",
      payload: { id: uuidv4(), title, author, year }
    });
    setTitle(""); setAuthor(""); setYear("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      <input type="number" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} required />
      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBookForm;
