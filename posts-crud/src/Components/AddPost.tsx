import { useState } from "react";

export interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostItemProps {
  post: Post;
  onDelete: () => void;
  onEdit: (post: Post) => void;
}

function PostItem({ post, onDelete, onEdit }: PostItemProps) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <button onClick={onDelete}>Delete</button>
      <button onClick={() => onEdit(post)}>Edit</button>
    </div>
  );
}

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Add a new post
  const handleAdd = () => {
    const newPost: Post = { id: Date.now(), title, body };
    setPosts(prev => [newPost, ...prev].slice(0, 3));
    setTitle("");
    setBody("");
    setShowAdd(false);
  };

  // Update an existing post
  const handleUpdate = () => {
    if (!editingPost) return;
    setPosts(prev =>
      prev.map(p => (p.id === editingPost.id ? { ...p, title, body } : p))
    );
    setEditingPost(null);
    setTitle("");
    setBody("");
  };

  const handleDelete = (id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  const startEdit = (post: Post) => {
    setEditingPost(post);
    setTitle(post.title);
    setBody(post.body);
  };

  return (
    <div>
      <h2>Posts</h2>

      {/* Add / Update form */}
      {showAdd && (
        <div>
          <h3>Add Post</h3>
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
          <button onClick={handleAdd}>Add</button>
          <button onClick={() => setShowAdd(false)}>Cancel</button>
        </div>
      )}

      {editingPost && (
        <div>
          <h3>Update Post</h3>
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
          <button onClick={() => setEditingPost(null)}>Cancel</button>
        </div>
      )}

      <button onClick={() => setShowAdd(true)}>Add New Post</button>

      {/* Posts list */}
      {posts.map(post => (
        <PostItem
          key={post.id}
          post={post}
          onDelete={() => handleDelete(post.id)}
          onEdit={startEdit}
        />
      ))}
    </div>
  );
}
