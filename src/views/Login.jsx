import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (formData) => {
    try {
      const response = await axios.post(`${API_BASE}/admin/signin`, formData);
      console.log(response.data);
       alert("登入成功");

      const { token, expired } = response.data;
      document.cookie = `hexToken=${token};expires=${new Date(expired)}`;
      axios.defaults.headers.common["Authorization"] = token;
      navigate("/admin/product");
      
    } catch (error) {
      console.log(error.response?.data);
      alert("登入失敗");
    }
  };

  return (
    <div className="container login">
      <h1>請先登入</h1>
      <form className="form-floating" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control"
            name="username"
            placeholder="name@example.com"
            {...register("username", {
              required: "請輸入 Email",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Email 格式不正確",
              },
            })}
          />
          <label htmlFor="username">Email address</label>
        </div>
        {errors.username && (
          <p className="text-danger">{errors.username.message}</p>
        )}
        <div className="form-floating">
          <input
            type="password"
            className="form-control"
            name="password"
            placeholder="Password"
            {...register("password", {
              required: "請輸入 密碼",
              minLength: {
                value: 6,
                message: "密碼最少 6 碼",
              },
            })}
          />
          <label htmlFor="password">Password</label>
        </div>
        {errors.password && (
          <p className="text-danger">{errors.password.message}</p>
        )}
        <button
          type="submit"
          className="btn btn-primary w-100 mt-2"
        >
          登入
        </button>
      </form>
    </div>
  );
}

export default Login;
