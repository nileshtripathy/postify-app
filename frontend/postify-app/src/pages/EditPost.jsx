import { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";

export default function EditPost() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // fetch existing data
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await API.get(`/posts/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch {
        alert("Error loading post");
      }
    };

    fetchPost();
  }, [id]);

  const handleUpdate = async () => {
    try {
      await API.put(`/posts/${id}`, { title, content });
      alert("Updated successfully");
    } catch {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h2>Edit Post</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}