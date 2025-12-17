import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BookProvider } from "./context/BookContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import SearchPage from "./pages/SearchPage";
import BookDetails from "./pages/BookDetails";
import AddBookForm from "./components/AddBookForm";

function App() {
  return (
    <BookProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<AddBookForm />} />
        </Routes>
      </Router>
    </BookProvider>
  );
}

export default App;
