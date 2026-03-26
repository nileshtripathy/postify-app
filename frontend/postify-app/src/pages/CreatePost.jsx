import { useState } from "react";
import API from "../api/axios";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async () => {
    try {
      await API.post("/posts", { title, content });
      alert("Post created");
    } catch {
      alert("Error creating post");
    }
  };

  return (
    <div>
      <h2>Create Post</h2>
      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />
      <button onClick={handleSubmit}>Create</button>
    </div>
  );
}