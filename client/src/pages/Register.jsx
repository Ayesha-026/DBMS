import { useState }
from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData]
    = useState({
      name: "",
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

      await API.post(
        "/auth/register",
        formData
      );

      alert(
        "Registered Successfully"
      );

      navigate("/");

    } catch (error) {

      alert(
        error.response?.data
          ?.error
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
          Register
        </h1>

        <form
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Name"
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
            bg-green-500
            hover:bg-green-600
            text-white
            py-3
            rounded-xl
            text-lg
            transition
            "
          >
            Register
          </button>

        </form>

        <p
          className="
          text-gray-300
          text-center
          mt-6
        "
        >
          Already have an account?

          <Link
            to="/"
            className="
            text-blue-400
            ml-2
          "
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;