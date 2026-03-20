import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";

export default function Auth() {

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (isLogin) {
      // LOGIN
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (
        storedUser &&
        storedUser.email === email &&
        storedUser.password === password
      ) {
        localStorage.setItem("isLoggedIn", true);
        navigate("/dashboard");
      } else {
        alert("Invalid credentials");
      }

    } else {
      // SIGNUP
      const user = { email, password };
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", true);

      navigate("/dashboard");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="min-h-screen bg-white/20 backdrop-blur-md">

        <Navbar />

        <div className="flex justify-center items-center h-[80vh]">

          <div className="bg-white/40 backdrop-blur-xl p-8 rounded-2xl shadow-lg w-full max-w-md">

            <h2 className="text-2xl font-bold mb-6 text-center">
              {isLogin ? "Login" : "Create Account"}
            </h2>

            <input
              type="email"
              placeholder="Email"
              className="w-full mb-4 p-3 rounded-lg border outline-none focus:ring-2 focus:ring-[#B72E5C]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 p-3 rounded-lg border outline-none focus:ring-2 focus:ring-[#B72E5C]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-[#B72E5C] to-rose-500 text-white py-3 rounded-lg hover:scale-105 transition"
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>

            <p className="text-sm text-center mt-4">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <span
                onClick={() => setIsLogin(!isLogin)}
                className="text-[#B72E5C] cursor-pointer ml-1"
              >
                {isLogin ? "Sign up" : "Login"}
              </span>
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}