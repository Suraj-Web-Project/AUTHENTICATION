import React, { useContext, useState } from "react";
import { dataContext } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const { serverUrl, userData, setUserData, getUserdata } =
    useContext(dataContext);
  let navigate = useNavigate();

  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);

  //  API Fetch Using Axios
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      let { data } = await axios.post(
        serverUrl + "/api/login",
        {
          email,
          password,
        },
        { withCredentials: true }
      ); // for passing the cookies..
     
      setUserData(data.user);
      await getUserdata();
      
      alert(" You Login Successfully");
      if (userData) {
        navigate("/");               // Redirect to home page after successful login
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center">
      <div className="w-[90%] max-w-[500px] h-[600px] bg-[#84577ccc] rounded flex flex-col justify-center items-center gap-[20px]">
        <h1 className="text-white text-[20px] font-semibold flex justify-center items-center">
          Login
        </h1>
        <form
          className="w-full flex flex-col items-center justify-center gap-[20px]"
          onSubmit={handleLogin}
        >
          {/* Username, Email, Password */}
          <div className="w-4/5 flex flex-col items-center gap-4 mt-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full h-[50px] bg-white outline-none border-none rounded-lg px-4 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full h-[50px] bg-white outline-none border-none rounded-lg px-4 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="bg-[#1da4ed] text-black px-[10px] py-[5px] rounded-lg">
            Login
          </button>
          <p
            className="text-white cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Want to Create New Account 👉{" "}
            <span className="text-[#1da4ed]">Signup</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
