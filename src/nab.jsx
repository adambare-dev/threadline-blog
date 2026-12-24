import React, { useState } from "react";
import { Link } from "react-router-dom";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="bg-slate-80/20 sticky top-0 z-1000 backdrop-blur-md flex items-center p-4 justify-between min-w-screen px-5 py-5 border-b border-slate-600">
        <div className="flex gap-2 items-center">
          <img
            src="./react-router-logo.png"
            alt="Router Logo"
            className="w-8 h-8 md:w-12 md:h-12 rounded-full object-cover border-2 border-white shadow-md hover:scale-105 transition-transform duration-200"
          />
          <h3 className="font-bold text-2xl">Router</h3>
        </div>
        <button
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <span className="font-bold text-xl md:text-lg">&#10005;</span>
          ) : (
            <span className="font-bold text-xl md:text-lg">&#9776;</span>
          )}
        </button>
        <ul className="hidden md:flex gap-4">
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"about"}>About</Link>
          </li>
          <li>
            <Link to={"posts"}>posts</Link>
          </li>
          <li>
            <Link to={"newPost"}>NewPost</Link>
          </li>
        </ul>
      </nav>
      {isOpen && (
        <ul className="flex flex-col gap-4 p-5 text-center">
          <li>
            <Link to={"/"} className="font-semibold text-2xl">
              Home
            </Link>
          </li>
          <li>
            <Link to={"about"} className="font-semibold text-2xl" g>
              About
            </Link>
          </li>
          <li>
            <Link to={"posts"} className="font-semibold text-2xl">
              posts
            </Link>
          </li>
        </ul>
      )}
    </>
  );
}

export default Navbar;
