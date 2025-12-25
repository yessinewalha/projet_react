import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Post } from "./Posts";

export default function UpdatePost() {
  const location = useLocation();
  const navigate = useNavigate();

  const post = location.state?.post as Post;
  const onUpdate = location.state?.onUpdate as (post: Post) => void;

  const [title, setTitle] = useState(post?.title || "");
  const [body, setBody] = useState(post?.body || "");

  const handleUpdate = () => {
    if (!post) return;
    const updatedPost: Post = { ...post, title, body };
    onUpdate?.(updatedPost);
    navigate("/");
  };

  return (
    <div>
      <h2>Update Post</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Body"
        value={body}
        onChange={e => setBody(e.target.value)}
      />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
