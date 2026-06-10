import { useState }
from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData]
    = useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    try {

      const res =
        await API.post(
          "/auth/login",
          formData
        );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/home");

    } catch (error) {

      alert(
        error.response?.data
          ?.message
        || error.message
      );

    }

  };

  return (

    <div
      className="
      min-h-screen
      bg-gray-900
      flex
      items-center
      justify-center
    "
    >

      <div
        className="
        bg-gray-800
        p-10
        rounded-2xl
        shadow-2xl
        w-[400px]
      "
      >

        <h1
          className="
          text-4xl
          font-bold
          text-white
          text-center
          mb-8
        "
        >
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="
            w-full
            p-3
            rounded-xl
            mb-4
            bg-gray-700
            text-white
            outline-none
            "
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="
            w-full
            p-3
            rounded-xl
            mb-6
            bg-gray-700
            text-white
            outline-none
            "
          />

          <button
            type="submit"
            className="
            w-full
            bg-blue-500
            hover:bg-blue-600
            text-white
            py-3
            rounded-xl
            text-lg
            transition
            "
          >
            Login
          </button>

        </form>

        <p
          className="
          text-gray-300
          text-center
          mt-6
        "
        >
          Don't have an account?

          <Link
            to="/register"
            className="
            text-blue-400
            ml-2
          "
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;