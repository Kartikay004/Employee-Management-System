
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";


function Login() {
   const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
const navigate = useNavigate();

  
const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  setLoading(true);

  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    login(
  response.data.access_token,
  response.data.role,
  response.data.username,
  response.data.employee_id
);

    if (response.data.role === "Admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/employee/dashboard");
    }

  } catch (error) {
    alert(
      error.response?.data?.detail || "Login Failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          Employee Management System
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Welcome Back
        </p>

        <form className="mt-8 space-y-5"
         onSubmit={handleLogin}>

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
     className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
              
             
      
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}

  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  className="text-blue-600 mt-2 text-sm"
>
  Toggle Password
</button>
          </div>

          <button
  type="submit"
  disabled={loading}
  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
>
  {loading ? "Logging In..." : "Login"}
</button>

        </form>

      </div>
    </div>
  );
}

export default Login;