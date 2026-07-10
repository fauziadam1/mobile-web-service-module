import { NavLink } from "react-router";
import { useBookmark } from "../components/bookmark-provider";

export default function BookmarkPage() {
  const { bookmarks } = useBookmark();

  return (
    <>
      <div className="container-bookmark">
        <div className="container-posts">
          {bookmarks.map((P) => (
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
    </>
  );
}
