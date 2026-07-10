import { useContext, createContext, useState } from "react";

const BookmarkContext = createContext();

export default function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState([]);

  const addBookmark = (bookmark) => {
    const data = [...bookmarks, bookmark];

    setBookmarks(data);
  };

  const removeBookmark = (bookmark) => {
    const data = bookmarks.filter((prev) => prev.id !== bookmark.id);
    setBookmarks(data);
  };

  const values = {
    addBookmark,
    removeBookmark,
    bookmarks,
  };

  return (
    <BookmarkContext.Provider value={values}>
      {children}
    </BookmarkContext.Provider>
  );
}

export const useBookmark = () => useContext(BookmarkContext);