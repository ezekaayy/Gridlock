import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { SignupPage } from "./pages/SignupPage";
import { LoginPage } from "./pages/LoginPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Layout>
  );
}

const HomePage = () => <div className="p-8">Home Page</div>;
const ProductsPage = () => <div className="p-8">Products Page</div>;
// const LoginPage = () => <div className="p-8">Login Page</div>;
// const SignupPage = () => <div className="p-8">Signup Page</div>;
const DashboardPage = () => <div className="p-8">Dashboard Page</div>;

export default App;
