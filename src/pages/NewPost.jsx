import { useState } from "react";
function NewPost({ setPosts }) {
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");

  function addNewPost() {
    if (postTitle === "" || postContent === "") return;
    const newPost = {
      title: postTitle,
      content: postContent,
      author: "John doe",
      date: "November 17, 2026",
      likes: 9,
      id: Date.now(),
    };
    setPosts((prev) => [...prev, newPost]);
    setPostTitle("");
    setPostContent("");
  }

  return (
    <div className="mx-auto mt-0 max-w-3xl w-full rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between rounded-xl bg-gradient-to-r from-emerald-700 to-green-600 px-5 py-4 text-white shadow-sm">
        <div>
          <h1 className="text-left text-2xl font-bold tracking-tight">
            Add new Post
          </h1>
          <p className="text-left text-xs text-emerald-100 mt-0.5">
            Draft and publish a new entry to your blog feed
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-emerald-50 backdrop-blur-sm">
          Draft
        </span>
      </div>

      <div className="space-y-5">
        <div>
          <p className="text-left text-sm font-semibold text-slate-700 mb-1.5">
            Title:
          </p>
          <input
            type="text"
            placeholder="Add post Title"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 px-4 text-slate-900 placeholder:text-slate-400 transition duration-150 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
          />
        </div>

        <div>
          <p className="text-left text-sm font-semibold text-slate-700 mb-1.5">
            Post:
          </p>
          <textarea
            name=""
            id=""
            rows={5}
            placeholder="add post Content"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50/50 p-4 text-slate-900 placeholder:text-slate-400 transition duration-150 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
          ></textarea>
        </div>

        <button
          onClick={addNewPost}
          className="mt-2 w-full rounded-xl bg-emerald-700 py-3.5 px-6 font-bold text-white shadow-sm transition duration-150 hover:bg-emerald-800 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-emerald-600/25 cursor-pointer"
        >
          Submit this Post
        </button>
      </div>
    </div>
  );
}
export default NewPost;
