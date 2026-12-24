import { Link } from "react-router-dom";

function About() {
  return (
    <div className="p-6 text-center md:text-left ">
      <h1 className="font-bold text-4xl tracking-tighter text-teal-400 mb-6">
        About This Project
      </h1>
      <p className="leading-loose md:leading-relaxed text-lg md:text-base wrap-break-word ">
        Welcome to Posts, an interactive web application built as a personal
        portfolio project to showcase modern front-end development. Powered by
        React, the application leverages React Router for seamless, single-page
        navigation and utilizes core React state management basics to handle
        real-time user interactions like browsing content, liking or disliking
        posts, and reading comments. The entire platform is styled with Tailwind
        CSS to ensure a clean, responsive, and mobile-friendly user interface.
        You can explore the full source code and technical implementation
        directly on GitHub.
      </p>
      <hr className="text-slate-700 mt-8" />
      <div>
        <h3 className="font-bold text-2xl text-slate-400 mt-8">Quick Links</h3>
        <small className="font-bold text-6xl animate-bounce text-green-600 ">
          &darr;
        </small>
        <nav className=" shadow py-10 px-4 border border-slate-200 rounded-xl mt-4 max-w-md">
          <ul className="flex justify-evenly">
            <li>
              <Link
                title="go back to home page"
                to={"/"}
                className="font-semibold text-lg text-blue-400 hover:border-b border-slate-500 hover:text-gray-400"
              >
                Home
              </Link>
            </li>
            <li>
              {" "}
              <Link
                title="veiw the pots"
                to="/posts"
                className="font-semibold text-lg text-blue-400 hover:border-b border-slate-500 hover:text-gray-400 transition-transform duration-200"
              >
                Posts
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default About;
