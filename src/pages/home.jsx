import axios from "axios";
import { Layout } from "../components/layout";
import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { useBookmark } from "../components/bookmark-provider";

export default function HomePage() {
  const [Posts, setPosts] = useState([]);
  const [Breakings, setBreakings] = useState([]);
  const { addBookmark, removeBookmark, bookmarks } = useBookmark();
  const [categories, setCategories] = useState(
    () => JSON.parse(localStorage.getItem("categories")) || [],
  );

  const getBreakings = async () => {
    try {
      const res = await axios.get("http://localhost:5555/api/posts");

      setBreakings(
        res.data.data.items.filter((data) => data.is_breaking === true),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5555/api/posts?category=${categories.join(",")}`,
      );
      console.log(res.data.data);
      setPosts(res.data.data.items);
    } catch (error) {
      alert(error);
    }
  };

  useEffect(() => {
    getBreakings();
    fetchPosts();
  }, []);

  return (
    <>
      <div className="container-home">
        <h1>Breaking News</h1>
        <div className="breaking-news">
          {Breakings.map((B) => (
            <div key={B.id} className="breaking-news-content">
              <img src={B.thumbnail} alt="thumbnail" />
            </div>
          ))}
        </div>
        <h1>Recommendations</h1>
        <div className="container-posts">
          {Posts.map((P) => (
            <div key={P.id} className="card-posts">
              <img src={P.thumbnail} alt="thumbnail" />
              <span>
                <h1>{P.category.name}</h1>
                <NavLink to={`/post/${P.slug}`}>{P.title}</NavLink>
                <p>{P.created_at}</p>
                <button
                  onClick={() =>
                    bookmarks.some((bookmark) => bookmark.id == P.id)
                      ? removeBookmark(P)
                      : addBookmark(P)
                  }
                >
                  {bookmarks.some((bookmark) => bookmark.id == P.id)
                    ? "Unbookmark"
                    : "bookmark"}
                </button>
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
