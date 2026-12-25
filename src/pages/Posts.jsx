import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
//import {  FaSearch} from 'react-icons';
import { FaSearch } from "react-icons/fa";

function Posts({ posts }) {
  const navigate = useNavigate();

  const [input, setInpu] = useState("");
  const filtredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(input.trim().toLowerCase()),
  );

  return (
    <>
      <div className="mx-auto w-full max-w-5xl overflow-x-hidden px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Your Blog Posts
          </h2>

          <section className="relative flex w-full items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-2.5 shadow-xs transition duration-150 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-600/15 sm:w-80">
            <article className="shrink-0">
              <FaSearch className="text-slate-400" size={16} />
            </article>
            <input
              type="text"
              placeholder="search posts..."
              className="w-full min-w-0 bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
              value={input}
              onChange={(e) => setInpu(e.target.value)}
            />
          </section>
        </div>

        <article className="mt-4 flex w-full flex-col gap-4">
          {filtredPosts.length > 0 ? (
            filtredPosts.map((post) => (
              <div
                key={post.id}
                className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition duration-150 hover:border-emerald-300 hover:shadow-sm sm:p-6"
              >
                <article className="flex flex-col gap-2 mb-3  pb-2.5">
                  <h3 className=" text-xl font-bold text-slate-900">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <p>{post.author}</p>
                    <small>{post.date}</small>
                  </div>
                </article>

                <div>
                  <p className="mb-5 text-base leading-relaxed text-slate-700">
                    {post.content}
                  </p>

                  <Link
                    to={`/postsDetails/${post.id}`}
                    title="clik to veiw the post details"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 transition hover:text-emerald-800 hover:underline sm:text-base"
                  >
                    View post detils &rarr;
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-lg font-semibold text-slate-600">
              No posts found😒😓❗
            </p>
          )}
        </article>
        {/* <hr className="mt-6 text-gray-500" /> */}
        <section className="mt-10 text-center">
          <button
            className="mx-auto inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-xs transition duration-300 hover:-translate-x-1 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
            onClick={() => navigate("/")}
          >
            &larr; Go to Home Page
          </button>
        </section>
      </div>
    </>
  );
}

export default Posts;
