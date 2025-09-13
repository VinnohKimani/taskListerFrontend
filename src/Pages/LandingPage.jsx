import React from "react";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-amber-400 to-amber-500 shadow-md">
        <div className="flex items-center justify-between px-8 py-4">
          <h1 className="font-bold font-serif text-4xl md:text-6xl lg:text-7xl">
            Task Lister
          </h1>
          <nav className="flex space-x-3 text-lg md:text-2xl pt-3">
            <Link to="/signup" className="hover:text-green-600 underline">
              Register
            </Link>
            <Link to="/login" className="hover:text-green-600 underline">
              Login
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-grow flex  items-center justify-center bg-amber-200">
        <div className="text-center max-w-xl p-5">
          <p className=" font-bold text-2xl  text-amber-700 mb-4">
            Nothing is as satisfying as laying down to sleep with tomorrow
            already mapped out.
          </p>
          <p className="text-lg text-gray-700 mb-2">
            Go ahead and list your tasks.
          </p>
          <Link
            to="/signup"
            className="text-3xl hover:text-green-600 underline"
          >
            Register
          </Link>
          <h1 className="text-3xl font-bold text-amber-700 pt-3">
            A planned day is a conquered day.
          </h1>
        </div>
      </main>
      <div>
        {" "}
        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
