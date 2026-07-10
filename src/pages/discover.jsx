import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router";

function useDebounce(cb, delay) {
  const [Debounce, setDebounce] = useState(cb);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounce(cb);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [cb, delay]);

  return Debounce;
}

export default function DiscoverPage() {
  const [Cats, setCategories] = useState([]);
  const [Selected, setSelected] = useState([]);
  const [Posts, setPosts] = useState([]);
  const [Search, setSearch] = useState("");
  const [Loading, setLoading] = useState(false);
  const [Page, setPage] = useState(1);
  const [LastPage, setLastPage] = useState(1);

  const debounceValue = useDebounce(Search, 500);

  const fetchCats = async () => {
    try {
      const res = await axios.get("http://localhost:5555/api/categories");
      console.log(res.data);
      setCategories(res.data.categories);
    } catch (error) {
      alert(error);
    }
  };

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5555/api/posts?page=${Page}&category=${Selected}&search=${debounceValue}`,
      );
      console.log(res.data.data);

      if (Page === 1) {
        setPosts(res.data.data.items);
      } else {
        setPosts((prev) => [...prev, ...res.data.data.items]);
      }

      setLastPage(res.data.data.last_page);
    } catch (error) {
      alert(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [Page, Selected, debounceValue]);

  useEffect(() => {
    setPage(1);
  }, [Selected, debounceValue]);

  useEffect(() => {
    fetchCats();
  }, []);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;

    const handleScroll = () => {
      const isAtBottom =
        main.clientHeight + main.scrollTop >= main.scrollHeight - 100;

      if (isAtBottom && !Loading && Page < LastPage) {
        setPage((prev) => prev + 1);
      }
    };

    main.addEventListener("scroll", handleScroll);
    return () => main.removeEventListener("scroll", handleScroll);
  }, [Loading, Page, LastPage]);

  useEffect(() => {});

  return (
    <>
      <div className="container-discover">
        <input
          type="text"
          value={Search}
          className="search"
          placeholder="Cari Sesuatu..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="categories">
          {Cats.map((C) => (
            <button
              key={C.id}
              onClick={() => {
                const isSelected = Selected.some((cat) => cat === C.slug);

                if (isSelected) {
                  setSelected((prev) => prev.filter((p) => p !== C.slug));
                } else {
                  setSelected((prev) => [...prev, C.slug]);
                }
              }}
              className={`${Selected.some((cat) => cat === C.slug) && "selected"}`}
            >
              {C.name}
            </button>
          ))}
        </div>
        <div>
          <div className="container-posts">
            {Posts.map((P) => (
              <div key={P.id} className="card-posts">
                <img src={P.thumbnail} alt="thumbnail" />
                <span>
                  <h1>{P.category.name}</h1>
                  <NavLink to={`/post/${P.slug}`}>{P.title}</NavLink>
                  <p>{P.created_at}</p>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
