import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import "./index.css";

const App = () => {
  const location = useLocation();

  // Define em quais rotas a NavBar será escondida
  const hideNavbar =
    location.pathname === "/" || location.pathname === "/register";

  return (
    <div className="flex min-h-screen">
      {/* Exibe a NavBar somente quando necessário */}
      {!hideNavbar && <Navbar />}
      <div className="flex-1 bg-gray-100">
        <AppRoutes />
      </div>
    </div>
  );
};

export default App;
