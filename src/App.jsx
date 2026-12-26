import { useEffect, useState } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Posts from "./pages/Posts";
import Layout from "./Layout";
import PostDetails from "./PostDetails";
import Comments from "./Comments";
import NewPost from "./pages/NewPost";
import { BrowserRouter, Route, Routes } from "react-router-dom";
function App() {
  const [posts, setPosts] = useState(
    JSON.parse(localStorage.getItem("Posts")) || [
      {
        id: 1,
        title: "Getting Started with React and Tailwind",
        content:
          "Building responsive user interfaces has never been easier when combining React components with Tailwind utility classes.",
        author: "Amina",
        date: "October 1, 2026",
        likes: 12,
      },
      {
        id: 2,
        title: "Understanding React State and Reducers",
        content:
          "When your application grows beyond simple useState hooks, migrating state logic to useReducer helps keep your components clean and predictable.",
        author: "Mohamed",
        date: "October 2, 2026",
        likes: 24,
      },
      {
        id: 3,
        title: "Tips for Clean Front-End Architecture",
        content:
          "Keep your components modular by separating reusable UI elements, managing state at the right level, and keeping side effects clean with useEffect.",
        author: "Fatima",
        date: "October 3, 2026",
        likes: 18,
      },
    ],
  );
  const [comments, setComments] = useState(
    JSON.parse(localStorage.getItem("comments")) || [
      {
        name: "Ali",
        profile: "/pexels-andrewperformance1-697509.jpg",
        commen: "this is very cool right😂",
        id: 1,
      },
      {
        name: "John doe",
        profile: "/pexels-anna-nekrashevich-6801642.jpg",
        commen: "manging the state with useRducer was my most diffucult part😢",
        id: 2,
      },
      {
        name: "Usama",
        profile: "/pexels-pixabay-262391.jpg",
        commen: "very heplful Post",
        id: 3,
      },
      {
        name: "Amina",
        profile: "/pexels-divinetechygirl-1181354.jpg",
        commen: "Tailwind was great chioce",
        id: 4,
      },
    ],
  );

  const commentsNum = comments.length;
  useEffect(() => {
    localStorage.setItem("Posts", JSON.stringify(posts));
    // console.log(posts);
  }, [posts]);
  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);
  return (
    <>
      <div className=" bg-white w-screen relative text-slate-800">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="posts" element={<Posts posts={posts} />} />
              <Route path="newPost" element={<NewPost setPosts={setPosts} />} />
              <Route
                path="postsDetails/:id"
                element={
                  <PostDetails
                    Comments={<Comments comments={comments} />}
                    setComments={setComments}
                    commentsNum={commentsNum}
                    posts={posts}
                    setPosts={setPosts}
                  />
                }
              />
            </Route>
            {/* <Route path="/postsDetails/:id" element={<PostDetails />} /> */}
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
