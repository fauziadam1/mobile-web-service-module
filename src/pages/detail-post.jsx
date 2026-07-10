import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";

export default function DetailPost() {
  const { slug } = useParams();
  const [Post, setPost] = useState();
  const [Posts, setPosts] = useState([]);

  const fetchPost = async () => {
    try {
      const res = await axios.get(`http://localhost:5555/api/posts/${slug}`);
      console.log(res.data.data);
      setPost(res.data.data);
    } catch (error) {
      alert(error);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5555/api/posts?category=${Post.category.slug}&per_page=3`,    
      );
      console.log(Post.category.slug);
      console.log(res.data.data);
      setPosts(res.data.data.items);
    } catch (error) {
      alert(error);
      console.log(error);
    }
  };

  useEffect(() => {
    if (!Post) {
      return;
    }

    fetchPosts();
  }, [Post]);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  return (
    <>
      <div className="container-detail">
        {Post && (
          <div className="detail-content">
            <span>
              <img src={Post.thumbnail} alt={Post.slug} />
              <h1>{Post.title}</h1>
              <p>{Post.created_at}</p>
              <p>{Post.creator_name}</p>
              <p>{Post.category.name}</p>
              <p>{Post.visited_count}</p>
              <p>{Post.tags}</p>
            </span>
            <p>{Post.content}</p>
          </div>
        )}

        <div>
            <h1>Related</h1>
          {Posts.filter((P) => P.slug !== Post.slug).map((P) => (
            <div key={P.id} className="container-posts">
              <div className="card-posts">
                <img src={P.thumbnail} alt="thumbnail" />
                <span>
                  <h1>{P.category.name}</h1>
                  <NavLink to={`/post/${P.slug}`}>{P.title}</NavLink>
                  <p>{P.created_at}</p>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
