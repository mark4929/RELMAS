import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-xl font-bold">
        <Link to="/">R.M.S</Link>
      </div>

      <div className="space-x-6 flex items-center">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>

        {user ? (
          <>
            <span className="font-medium">Hi, {user.name} ({user.role})</span>
            <Link to="/profile">Profile</Link>
            <button onClick={onLogout} className="bg-red-500 px-3 py-1 rounded text-white">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
