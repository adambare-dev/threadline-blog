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
    <div className="text-center mt-0 max-w-6xl w-full ">
      <h1 className="bg-green-700 text-white p-3 my-3 rounded-lg text-left text-2xl font-bold">
        Add new Post
      </h1>
      <p className="text-left mt-3">Title:</p>
      <input
        type="text"
        placeholder="Add post Title"
        value={postTitle}
        onChange={(e) => setPostTitle(e.target.value)}
        className="border rounded-lg py-3 px-4 w-full focus:border-blue-600"
      />
      <p className="text-left mt-3">Post:</p>
      <textarea
        name=""
        id=""
        rows={4}
        placeholder="add post Content"
        value={postContent}
        onChange={(e) => setPostContent(e.target.value)}
        className="border rounded-lg p-2 w-full"
      ></textarea>
      <br />
      <button
        onClick={addNewPost}
        className="border mt-5 py-3 px-5 bg-green-700 text-white font-bold rounded-xl  cursor-pointer w-full"
      >
        Submit this Post
      </button>
    </div>
  );
}
export default NewPost;
