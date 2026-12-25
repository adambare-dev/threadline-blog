import { useState } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="bg-slate-80/20 sticky top-0 z-1000 backdrop-blur-md flex items-center p-4 justify-between w-full px-5 py-5 border-b border-slate-600">
        <div className="flex gap-2 items-center">
          <img
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/React_Logo_SVG.svg/1280px-React_Logo_SVG.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
            alt="Router Logo"
            className="w-8 h-8 md:w-12 md:h-12 rounded-full object-cover  shadow-md hover:scale-105 transition-transform duration-200"
          />
          <h3
            className={
              isOpen
                ? "text-white font-bold text-2xl"
                : "text-black font-bold text-2xl"
            }
          >
            React JS Blog
          </h3>
        </div>

        <button
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <span className="font-bold text-xl md:text-lg text-white">
              &#10005;
            </span>
          ) : (
            <span className="font-bold text-xl md:text-lg">&#9776;</span>
          )}
        </button>

        <ul className="hidden md:flex gap-4">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-400 border-b-2 border-blue-400"
                  : "font-semibold  text-black"
              }
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"about"}
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-400 border-b-2 border-blue-400"
                  : "font-semibold  text-black"
              }
              onClick={() => setIsOpen(false)}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"posts"}
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-400 border-b-2 border-blue-400"
                  : "font-semibold  text-black"
              }
              onClick={() => setIsOpen(false)}
            >
              Posts
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"newPost"}
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-400 border-b-2 border-blue-400"
                  : "font-semibold  text-black"
              }
              onClick={() => setIsOpen(false)}
            >
              New Post
            </NavLink>
          </li>
        </ul>
      </nav>
      {isOpen && (
        <div className="fixed z-40 inset-0 flex flex-col justify-center items-center bg-slate-950/95">
          <ul className="flex flex-col gap-4 p-5">
            <li>
              <Link
                to={"/"}
                className="font-semibold text-2xl text-white"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to={"about"}
                className="font-semibold text-2xl text-white"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to={"posts"}
                className="font-semibold text-2xl text-white"
                onClick={() => setIsOpen(false)}
              >
                posts
              </Link>
            </li>
            <li>
              <Link
                to={"newPost"}
                className="font-semibold text-2xl text-white hover:text-slate-600  transition transform-3d"
                onClick={() => setIsOpen(false)}
              >
                newPost
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}

export default Navbar;
