import axios from "axios";
import { useEffect, useState } from "react";
import { RotatingLines } from "react-loader-spinner";
import { Navigate } from "react-router";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function ProtectRoute({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, SetLoading] = useState(true);

  const checkLogin = async () => {
    try {
      const response = await axios.post(`${API_BASE}/api/user/check`);
      console.log(response.data);
      setIsAuth(true);
    } catch (error) {
      console.log(error.response?.data.message);
    } finally {
      SetLoading(false);
    }
  };

  useEffect(() => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("hexToken="))
      ?.split("=")[1];

    if (token) {
      axios.defaults.headers.common["Authorization"] = token;
    }

    checkLogin();
  }, []);

  if (loading) return <RotatingLines />;
  if (!isAuth) return <Navigate to="/login" />

  return children;
}

export default ProtectRoute;
