import { toast } from "react-toastify";

const handleSubmit = async () => {
  try {
    await API.post("/posts", { title, content });

    toast.success("Post created successfully");
  } catch (err) {
    const message =
      err.response?.data?.message || "Something went wrong";

    toast.error(message); // ✅ SHOW ERROR
  }
};