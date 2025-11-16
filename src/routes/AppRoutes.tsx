import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/Login";
import RegisterPage from "../pages/Register";
import Home from "../pages/Home";
import ProductsPage from "../pages/Products";
import AuthService from "../services/AuthService";

const PrivateRoute = ({ element }: { element: JSX.Element }) => {
  const token = AuthService.getToken();
  return token ? element : <Navigate to="/" replace />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Rotas privadas */}
      <Route
        path="/InventoryManagement/home"
        element={<PrivateRoute element={<Home />} />}
      />
      <Route
        path="/InventoryManagement/Products"
        element={<PrivateRoute element={<ProductsPage />} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
