import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Optional, you can keep your CSS

const API_KEY = "YOUR_OMDB_API_KEY_HERE"; // <-- Replace with your OMDb API key
const SEARCH_URL = (q) =>
  `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(q)}`;
const DETAILS_URL = (id) =>
  `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`;

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Debounce search
  useEffect(() => {
    if (!query) {
      setMovies([]);
      setError(null);
      return;
    }
    const handler = setTimeout(() => fetchMovies(query), 500);
    return () => clearTimeout(handler);
  }, [query]);

  async function fetchMovies(q) {
    if (!API_KEY) {
      setError("No API key found. Please add your OMDb API key.");
      setMovies([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(SEARCH_URL(q));
      const data = await res.json();
      if (data.Response === "True") setMovies(data.Search);
      else {
        setMovies([]);
        setError(data.Error || "No results");
      }
    } catch {
      setError("Failed to fetch — check your network");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  async function openDetails(imdbID) {
    setDetailsLoading(true);
    setSelected(null);
    try {
      const res = await fetch(DETAILS_URL(imdbID));
      const data = await res.json();
      if (data.Response === "True") setSelected(data);
      else setError(data.Error || "Failed to get details");
    } catch {
      setError("Failed to fetch details");
    } finally {
      setDetailsLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: 16,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: 20 }}>
        <h1>Movie Search</h1>
        <p>Search for movies and view details</p>
      </header>

      <div
        style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}
      >
        <input
          style={{
            padding: 10,
            width: "80%",
            maxWidth: 500,
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies e.g. 'Inception'"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            style={{ marginLeft: 8, padding: 10 }}
          >
            Clear
          </button>
        )}
      </div>

      {loading && <p style={{ textAlign: "center" }}>Loading results...</p>}
      {error && !loading && (
        <p style={{ textAlign: "center", color: "red" }}>{error}</p>
      )}
      {!loading && !error && movies.length === 0 && query && (
        <p style={{ textAlign: "center" }}>No movies found for "{query}"</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))",
          gap: 12,
        }}
      >
        {movies.map((m) => (
          <div
            key={m.imdbID}
            onClick={() => openDetails(m.imdbID)}
            style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              textAlign: "center",
            }}
          >
            {m.Poster && m.Poster !== "N/A" && (
              <img
                src={m.Poster}
                alt={m.Title}
                style={{ width: "100%", borderRadius: 6 }}
              />
            )}
            <h4>{m.Title}</h4>
            <p style={{ fontSize: 12 }}>
              {m.Year} • {m.Type}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              borderRadius: 8,
              maxWidth: 700,
              width: "100%",
              padding: 20,
            }}
          >
            <button
              onClick={() => setSelected(null)}
              style={{ float: "right" }}
            >
              Close
            </button>

            {detailsLoading && <p>Loading details...</p>}

            {!detailsLoading && selected && (
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {selected.Poster && selected.Poster !== "N/A" && (
                  <img
                    src={selected.Poster}
                    alt={selected.Title}
                    style={{ width: 200, borderRadius: 6 }}
                  />
                )}
                <div style={{ flex: 1, minWidth: 200 }}>
                  <h2>
                    {selected.Title} (
                    {selected.imdbRating !== "N/A" ? selected.imdbRating : "—"})
                  </h2>
                  <p>
                    {selected.Year} • {selected.Runtime} • {selected.Genre}
                  </p>
                  <p>{selected.Plot}</p>
                  <p>
                    <strong>Director:</strong> {selected.Director}
                  </p>
                  <p>
                    <strong>Actors:</strong> {selected.Actors}
                  </p>
                  <p>
                    <strong>Language:</strong> {selected.Language}
                  </p>
                  <p>
                    <strong>Awards:</strong> {selected.Awards}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Render the app
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
