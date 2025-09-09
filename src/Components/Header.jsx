import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      {" "}
      <header className="bg-gradient-to-r from-amber-400 to-amber-500 shadow-md ">
        <div className="flex items-center justify-between px-8 py-4">
          <h1 className="font-bold font-serif text-4xl md:text-6xl lg:text-7xl">
            Task Lister
          </h1>
          <button
            className="text-2xl"
            onClick={handleLogout}
            title="Logout"
          >
            Logout
          </button>
        </div>
      </header>
    </div>
  );
};

export default Header;
