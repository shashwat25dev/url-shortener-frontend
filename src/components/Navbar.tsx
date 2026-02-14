import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">URL Shortener</h1>
      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-600">Shorten</Link>
        <Link to="/stats" className="hover:text-blue-600">Stats</Link>
        <Link to="/delete" className="hover:text-blue-600">Delete</Link>
      </div>
    </div>
  );
};

export default Navbar;
