import { Link, useNavigate } from "react-router-dom";
import { FaBox } from "react-icons/fa";
import AuthService from "../../services/AuthService";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    AuthService.logout();
    navigate("/"); // Redireciona para a página de login após o logout
  };

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gestão de Inventário</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
        >
          Sair
        </button>
      </header>
      <div className="grid grid-cols-2 gap-4">
        <Link
          to="/InventoryManagement/Products"
          className="p-6 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-start flex-col"
        >
          <FaBox size={20} className="mb-2" />
          <h2 className="text-xl font-bold">Produtos</h2>
          <p>Gerencie o seu inventário de Produtos</p>
        </Link>
      </div>
    </div>
  );
};

export default Home;
