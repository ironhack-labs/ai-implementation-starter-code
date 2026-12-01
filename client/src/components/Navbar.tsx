import { Link } from "react-router";

function Navbar() {
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/recipes/create">Create Recipe</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
