import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPostById } from "../services/api";
import { Post } from "../types/Post";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    if (id) {
      getPostById(Number(id))
        .then(res => setPost(res.data))
        .catch(() => setPost(null));
    }
  }, [id]);

  if (!post) return <p>Post does not exist</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}
