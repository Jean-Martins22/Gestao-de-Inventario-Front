import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaBox, FaBars, FaSignOutAlt } from "react-icons/fa";
import { useState } from "react";
import AuthService from "../../services/AuthService";

const Navbar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    AuthService.logout();
    navigate("/");
  };

  return (
    <div
      className={`h-screen bg-gray-800 text-white flex flex-col ${
        isCollapsed ? "w-16" : "w-64"
      } transition-all duration-300`}
    >
      <div className="flex items-center justify-between p-4">
        {!isCollapsed && <h1 className="text-xl font-bold">Labareda</h1>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-white focus:outline-none"
        >
          <FaBars size={20} />
        </button>
      </div>

      <nav className="flex-grow mt-4">
        <Link
          to="/InventoryManagement/home"
          className="flex items-center p-4 hover:bg-gray-700 transition-colors"
        >
          <FaHome size={20} className="mr-2" />
          {!isCollapsed && <span>Home</span>}
        </Link>
        <Link
          to="/InventoryManagement/Products"
          className="flex items-center p-4 hover:bg-gray-700 transition-colors"
        >
          <FaBox size={20} className="mr-2" />
          {!isCollapsed && <span>Produtos</span>}
        </Link>
      </nav>

      <div className="mt-auto mb-4">
        <button
          onClick={handleLogout}
          className="flex items-center w-full p-4 hover:bg-red-600 transition-colors"
        >
          <FaSignOutAlt size={20} className="mr-2" />
          {!isCollapsed && <span>Sair</span>}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
