import { Post } from "../types/Post";

interface Props {
  post: Post;
  onDelete: () => void;
  onUpdate: () => void;
}

export default function PostItem({ post, onDelete, onUpdate }: Props) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px 0" }}>
      <h4>{post.title}</h4>
      <p>{post.body}</p>
      <button onClick={onUpdate}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}
