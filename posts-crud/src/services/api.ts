import axios from "axios";
import { Post } from "../types/Post";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Get all posts
export const getAllPosts = () => {
  return axios.get<Post[]>(API_URL);
};

// Create new post
export const addPost = (post: Omit<Post, "id">) => {
  return axios.post<Post>(API_URL, post);
};

// Update post
export const editPost = (id: number, post: Partial<Post>) => {
  return axios.put<Post>(`${API_URL}/${id}`, post);
};

// Delete post
export const deletePost = (id: number) => {
  return axios.delete(`${API_URL}/${id}`);
};
