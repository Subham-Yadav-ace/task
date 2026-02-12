import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="text-2xl font-bold">
              TaskManager
            </Link>
            <Link
              to="/tasks"
              className="hover:bg-blue-700 px-3 py-2 rounded-md transition"
            >
              Tasks
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="font-semibold">{user?.email}</span>
              <span className="ml-2 px-2 py-1 bg-blue-700 rounded-full text-xs">
                {user?.role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md transition font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
