import { useEffect, useState } from "react";
import API from "../api/axios";
import Pagination from "../components/Pagination";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/posts?page=${page}&limit=5`);
      setPosts(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch {
      alert("Error loading posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page]);

  if (loading) return <p>Loading...</p>;
  if (!posts.length) return <p>No posts found</p>;

  return (
    <div>
      <h2>Dashboard</h2>

      {posts.map((p) => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
        </div>
      ))}

      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  );
}