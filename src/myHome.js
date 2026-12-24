import { useState } from "react";
import { Link } from "react-router-dom";

const INITIAL_POSTS = [
  {
    id: 1,
    title: "Getting Started with React Hooks",
    content:
      "useState and useEffect cover most everyday UI state, and lifting state up keeps small apps easy to trace.",
    author: "John doe",
    date: "November 17, 2026",
    likes: 9,
    comments: [
      {
        id: 101,
        author: "Amina",
        text: "Clean breakdown—helped me wire up my form.",
      },
      {
        id: 102,
        author: "Sam",
        text: "Using functional updates for likes is a nice touch.",
      },
    ],
  },
];

function HomePage() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [openCommentsId, setOpenCommentsId] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});

  function addNewPost(e) {
    e.preventDefault();
    if (postTitle.trim() === "" || postContent.trim() === "") return;

    const newPost = {
      id: Date.now(),
      title: postTitle.trim(),
      content: postContent.trim(),
      author: "John doe",
      date: "November 17, 2026",
      likes: 0,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    setPostTitle("");
    setPostContent("");
  }

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post,
      ),
    );
  }

  function handleDislike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: Math.max(0, post.likes - 1) } : post,
      ),
    );
  }

  function startEdit(post) {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
  }

  function saveEdit(id) {
    if (editTitle.trim() === "" || editContent.trim() === "") return;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, title: editTitle.trim(), content: editContent.trim() }
          : post,
      ),
    );
    setEditingId(null);
    setEditTitle("");
    setEditContent("");
  }

  function deletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function toggleComments(id) {
    setOpenCommentsId((prev) => (prev === id ? null : id));
  }

  function addComment(e, postId) {
    e.preventDefault();
    const text = (commentInputs[postId] || "").trim();
    if (!text) return;

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                { id: Date.now(), author: "You", text },
              ],
            }
          : post,
      ),
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      {/* Hero + Explore posts */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            React JS Blog
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
            Discover · Read · Share
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Create posts, react with likes or dislikes, read comments, and edit
            or delete entries.
          </p>
        </div>
        <Link
          to="/posts"
          className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 shrink-0"
        >
          Explore posts →
        </Link>
      </section>

      {/* Add new post */}
      <form
        onSubmit={addNewPost}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <div className="rounded-xl bg-gradient-to-r from-emerald-700 to-green-600 px-5 py-3.5 text-white">
          <h2 className="text-lg font-bold">Add new Post</h2>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Title
          </label>
          <input
            type="text"
            placeholder="Add post Title"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Post
          </label>
          <textarea
            rows={4}
            placeholder="Add post Content"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-700 py-3 font-bold text-white transition hover:bg-emerald-800 cursor-pointer"
        >
          Submit this Post
        </button>
      </form>

      {/* Posts feed */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Recent Posts ({posts.length})
          </h2>
          <Link
            to="/posts"
            className="text-sm font-semibold text-emerald-700 hover:underline"
          >
            View all posts
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
            No posts yet. Add one above to get started.
          </div>
        ) : (
          posts.map((post) => {
            const isEditing = editingId === post.id;
            const commentsOpen = openCommentsId === post.id;

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => saveEdit(post.id)}
                        className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">
                        {post.title}
                      </h3>
                      <span className="text-xs text-slate-500">
                        {post.author} · {post.date}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {post.content}
                    </p>
                  </>
                )}

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleLike(post.id)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 cursor-pointer"
                  >
                    Like ({post.likes})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDislike(post.id)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-amber-50 hover:border-amber-200 cursor-pointer"
                  >
                    Dislike
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleComments(post.id)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {commentsOpen ? "Hide comments" : "Comments"} (
                    {post.comments.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(post)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePost(post.id)}
                    className="rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>

                {/* Comments panel */}
                {commentsOpen && (
                  <div className="rounded-xl bg-slate-50 p-4 space-y-3 border border-slate-200/80">
                    {post.comments.length === 0 ? (
                      <p className="text-sm text-slate-500">No comments yet.</p>
                    ) : (
                      <ul className="space-y-2">
                        {post.comments.map((comment) => (
                          <li
                            key={comment.id}
                            className="rounded-lg bg-white px-3 py-2 text-sm border border-slate-200/70"
                          >
                            <span className="font-semibold text-slate-800">
                              {comment.author}:{" "}
                            </span>
                            <span className="text-slate-700">
                              {comment.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <form
                      onSubmit={(e) => addComment(e, post.id)}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentInputs[post.id] || ""}
                        onChange={(e) =>
                          setCommentInputs((prev) => ({
                            ...prev,
                            [post.id]: e.target.value,
                          }))
                        }
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                      >
                        Add
                      </button>
                    </form>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}

export default HomePage;
