import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white-500 p-4">
      <ul className="flex space-x-4">
        <li>
          <Link to="/" className="text-black hover:text-gray-300">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="text-black hover:text-gray-300">
            About
          </Link>
        </li>
        <li>
  <Link to="/content" className="text-black hover:text-gray-300">
    Content
  </Link>
</li>

      </ul>
    </nav>
  );
}

export default Navbar;

