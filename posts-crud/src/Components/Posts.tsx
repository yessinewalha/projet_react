import { useState } from "react";
import { Post } from "../types/Post";
import PostItem from "./Post";

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Delete a post
  const handleDelete = (id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id));
    if (editingPost?.id === id) {
      setEditingPost(null);
      setTitle("");
      setBody("");
    }
  };

  // Open Add form
  const handleShowAdd = () => {
    setShowAdd(true);
    setEditingPost(null);
    setTitle("");
    setBody("");
  };

  // Add a new post
  const handleAdd = () => {
    if (!title || !body) return;
    const newPost: Post = {
      id: Date.now(),
      title,
      body,
    };
    setPosts(prev => [newPost, ...prev].slice(0, 3));
    setShowAdd(false);
    setTitle("");
    setBody("");
  };

  // Open Update form
  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setTitle(post.title);
    setBody(post.body);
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

  return (
    <div>
      <h2>Posts</h2>
      <button onClick={handleShowAdd}>Add New Post</button>

      {/* Add Post Form */}
      {showAdd && (
        <div style={{ marginTop: "10px" }}>
          <h3>Add Post</h3>
          <input
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <br />
          <textarea
            placeholder="Body"
            value={body}
            onChange={e => setBody(e.target.value)}
          />
          <br />
          <button onClick={handleAdd}>Save</button>
          <button onClick={() => setShowAdd(false)}>Cancel</button>
        </div>
      )}

      {/* Update Post Form */}
      {editingPost && (
        <div style={{ marginTop: "10px" }}>
          <h3>Update Post</h3>
          <input
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <br />
          <textarea
            placeholder="Body"
            value={body}
            onChange={e => setBody(e.target.value)}
          />
          <br />
          <button onClick={handleUpdate}>Update</button>
          <button onClick={() => setEditingPost(null)}>Cancel</button>
        </div>
      )}

      {/* Posts List */}
      <div style={{ marginTop: "20px" }}>
        {posts.map(post => (
          <PostItem
            key={post.id}
            post={post}
            onDelete={() => handleDelete(post.id)}
            onUpdate={() => handleEdit(post)}
          />
        ))}
      </div>
    </div>
  );
}
