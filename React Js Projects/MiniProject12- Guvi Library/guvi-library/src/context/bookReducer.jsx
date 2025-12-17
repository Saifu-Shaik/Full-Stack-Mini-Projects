export const initialState = {
  books: [
    { id: 1, title: "React Basics", author: "Guvi", year: 2023 },
    { id: 2, title: "JavaScript Essentials", author: "John Doe", year: 2022 }
  ]
};

export const bookReducer = (state, action) => {
  switch(action.type) {
    case "ADD_BOOK":
      return { ...state, books: [...state.books, action.payload] };
    case "REMOVE_BOOK":
      return { ...state, books: state.books.filter(book => book.id !== action.payload) };
    default:
      return state;
  }
};
