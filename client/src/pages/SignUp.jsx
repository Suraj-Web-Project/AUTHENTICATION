import React, { useContext, useRef, useState } from "react";
import profile from "../assets/profile.png";
import { dataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function SignUp() {
  let { serverUrl, userData, setUserData, getUserdata } =
    useContext(dataContext);

  let navigate = useNavigate();

  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [userName, setUserName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  let file = useRef(null);

  //  API Fetch Using Axios
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !userName || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      let formdata = new FormData();
      formdata.append("firstName", firstName);
      formdata.append("lastName", lastName);
      formdata.append("userName", userName);
      formdata.append("email", email);
      formdata.append("password", password);

      if (backendImage) {
        formdata.append("profileImage", backendImage);
      }

      let { data } = await axios.post(serverUrl + "/api/signup", formdata, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      await getUserdata();
      setUserData(data.user);
      alert("Sign Up successfully");
     navigate("/");
      
    } catch (error) {
      console.log(error?.response?.data || error.message);

    }
  };

  let [frontedImage, setFrontendImage] = useState(profile);
  let [backendImage, setBackendImage] = useState(null);
  function handleImage(e) {
    //  For image handle
    let file = e.target.files[0];
    setBackendImage(file); // it show the imag in backend
    let image = URL.createObjectURL(file); //  the image converted into url for showing in frontend.

    setFrontendImage(image);
  }

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center">
      <div className="w-[90%] max-w-[500px] h-[600px] bg-[#84577ccc] rounded flex flex-col justify-center items-center gap-[20px]">
        <h1 className="text-white text-[20px] font-semibold flex justify-center items-center">
          Sign Up
        </h1>
        <form
          className="w-full flex flex-col items-center justify-center gap-[20px]"
          onSubmit={handleSignUp}
        >
          <input type="file" hidden ref={file} onChange={handleImage} />{" "}
          {/* A hidden file for image upload */}
          {/* Profile Icon or Avatar */}
          <div className="w-[100px] h-[100px] rounded-full bg-white mb-4 overflow-hidden relative border-2 border-white">
            <img
              src={frontedImage}
              alt="profile"
              className="w-[100%] h-[100%] "
            />
            <div
              className="w-[100%] h-[100%] bg-black top-0 absolute opacity-0 hover:opacity-50 cursor-pointer flex justify-center items-center text-white text-[20px] font-semibold"
              onClick={() => {
                file.current.click();
              }}
            >
              +
            </div>
          </div>
          {/* First & Last Name */}
          <div className="w-4/5 flex justify-center items-center gap-2">
            <input
              type="text"
              placeholder="First Name"
              className="w-1/2 h-[50px] bg-white outline-none border-none rounded-lg px-2.5 py-1.5"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-1/2 h-[50px] bg-white outline-none border-none rounded-lg px-2.5 py-1.5"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          {/* Username, Email, Password */}
          <div className="w-4/5 flex flex-col items-center gap-4 mt-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full h-[50px] bg-white outline-none border-none rounded-lg px-4 py-2"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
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
            Sign Up
          </button>
          <p
            className="text-white cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Already have an account ? 👉{" "}
            <span className="text-[#1da4ed]">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
