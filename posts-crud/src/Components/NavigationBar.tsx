import { Link } from "react-router-dom";

export default function NavigationBar() {
  return (
    <nav>
      <Link to="/">Posts</Link> |{" "}
      <Link to="/add">Add new Post</Link>
    </nav>
  );
}
