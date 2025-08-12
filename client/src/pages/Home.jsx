import React, { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Home() {
  let navigate = useNavigate();
  let { userData, setUserData, serverUrl } = useContext(dataContext);
  if (!userData) {
    navigate("/login");
  }

  const handleLogOut = async () => {
    try {
      let data = await axios.post(
        serverUrl + "/api/logout",
        {},
        { withCredentials: true }
      );
      setUserData(null);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="w-full h-screen bg-[#0d1818] flex flex-col items-center justify-center gap-[25px]">
      {/* Profile Section */}
      <div className="w-[100px] h-[100px] rounded-full bg-white mb-4 overflow-hidden relative border-2 border-white">
        <img
          src={userData.profileImage}
          alt="profile"
          className="w-[100%] h-[100%] "
        />
      </div>
      <p className="text-white text-20px">
        Hey{" "}
        <span className="text-[#0ce0e7] text-[25px] font-semibold">
          {userData.firstName}
        </span>
        , Welcome to the Home Page!
      </p>

      <button
        onClick={() => {
          handleLogOut();
        }}
        className="bg-[#1da4ed] text-black px-[10px] py-[5px] rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
