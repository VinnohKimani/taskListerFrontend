import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-gradient-to-r from-amber-400 to-amber-500 shadow-inner text-center py-4 fixed bottom-0 left-0 right-0 w-full">
        <p className="text-sm text-gray-800 font-medium">
          © {new Date().getFullYear()} Task Lister All Rights Reserved
        </p>
      </footer>
    </div>
  );
};

export default Footer;
