import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { FaRegThumbsDown, FaShareSquare } from "react-icons/fa";

import { FaTrashAlt, FaRegSave, FaRegEdit, FaTimes } from "react-icons/fa";

//import { BiDislike, BiSolidDislike, BiShareAlt } from "react-icons/bi";

import { BiLike } from "react-icons/bi";

import { FaCommentAlt } from "react-icons/fa";

function PostDetails({ Comments, setComments, commentsNum, posts, setPosts }) {
  const [selectedPost, setSelectedPost] = useState(null);
  const { id } = useParams();
  const [deletedMessage, setDeletedMessage] = useState(false);

  useEffect(() => {
    const post = posts.find((p) => p.id === Number(id));
    setSelectedPost(post);
  }, [id, posts]);
  const navigate = useNavigate();
  const [likes, setLikes] = useState(376);
  const [disLikesp, setDislikes] = useState(34);
  const [shares, setShares] = useState(127);
  const [like, setLike] = useState(false);
  const [disLike, setDislike] = useState(false);
  const [resadComnts, setReadComments] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  //coments Logic
  const [newComment, setNewComment] = useState("");
  function addNewComment() {
    if (newComment.trim() === "") return;
    const theNewComment = {
      name: "You",
      profile: null,
      commen: newComment,
      id: crypto.randomUUID(),
    };
    setComments((prev) => [theNewComment, ...prev]);
    setNewComment("");
  }
  function deletePost(id) {
    const theNewPosts = posts.filter((p) => p.id !== id);
    setDeletedMessage(true);
    setPosts(theNewPosts);
    setReadComments(false);
    setTimeout(() => {
      setDeletedMessage(false);
    }, 2000);
  }
  function fetchCoomet() {
    setLoadingComments(true);
    new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 2000);
    }).then(() => {
      setLoadingComments(false);
      setReadComments(true);
    });
  }
  // editpart

  const [editId, seteditId] = useState(null);
  const [editText, seteditText] = useState("");
  const [editedTitle, setEditedTitle] = useState("");
  function editItem(id) {
    const item = posts.find((i) => i.id == id);
    seteditId(id);
    seteditText(item.content);
    setEditedTitle(item.title);
  }
  function canceEdit() {
    seteditId(null);
    seteditText("");
    setEditedTitle("");
  }
  function saveChanges() {
    //    const updatedPost = selectedPost.id === editId? {...selectedPost,content: editText};
    const updatedPost = posts.map((p) =>
      p.id === selectedPost.id
        ? { ...p, title: editedTitle, content: editText }
        : p,
    );
    setPosts(updatedPost);
    seteditId(null);
    seteditText("");
    console.log(selectedPost.content);
  }
  return (
    <>
      <div className="mx-auto mt-6 w-full max-w-2xl overflow-x-hidden px-4 pb-10">
        <button
          className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition duration-200 hover:-translate-x-1 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/15 sm:text-base"
          onClick={() => navigate(-1)}
        >
          &larr; Go to posts
        </button>

        <section className="relative rounded-2xl border border-slate-200/90 bg-white px-4 py-5 text-slate-900 shadow-xs sm:px-6 sm:py-6">
          {selectedPost ? (
            <div className="flex flex-col justify-between">
              {/* Post content */}
              {editId === selectedPost.id ? (
                <div className="space-y-3">
                  <input
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-emerald-600 focus:outline-none w-full"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                  />
                  <textarea
                    name=""
                    id=""
                    autoFocus
                    rows={4}
                    value={editText}
                    onChange={(e) => seteditText(e.target.value)}
                    className="w-full rounded-xl border border-emerald-600 bg-slate-50/60 p-3.5 text-base text-slate-900 transition focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
                  ></textarea>
                  <section className="flex items-center gap-2">
                    <button
                      title="save changes"
                      className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-emerald-700 p-3 text-white shadow-xs transition duration-200 hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/20"
                      onClick={saveChanges}
                    >
                      <FaRegSave size={18} />
                    </button>
                    <button
                      title="do you want to camcel the editing"
                      className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white p-3 text-slate-600 transition duration-200 hover:bg-slate-100 hover:text-slate-900"
                      onClick={canceEdit}
                    >
                      <FaTimes size={18} />
                    </button>
                  </section>
                </div>
              ) : (
                <section>
                  <h3 className="mb-3 border-b border-slate-200 pb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {selectedPost.title}
                  </h3>

                  <p
                    className="min-w-0 wrap-break-word text-base leading-relaxed text-slate-700 sm:text-lg"
                    onDoubleClick={() => editItem(selectedPost.id)}
                  >
                    {selectedPost.content}
                  </p>

                  <article className="mt-6 flex items-center justify-between gap-3">
                    <button
                      title="delete this post"
                      className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-rose-700 transition duration-200 hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-4 focus:ring-rose-500/20"
                      onClick={() => deletePost(selectedPost.id)}
                    >
                      <FaTrashAlt size={18} />
                    </button>
                    <button
                      onClick={() => editItem(selectedPost.id)}
                      title="Edit the post or the title"
                      className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition duration-200 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/15"
                    >
                      <FaRegEdit size={18} />
                    </button>
                  </article>
                </section>
              )}

              <hr className="mt-6 border-slate-200" />
              {/* Iocons */}
              <section className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setLike((prev) => !prev);
                      setLikes((prev) => (like ? prev + -1 : prev + 1));
                    }}
                    className={
                      like
                        ? "inline-flex cursor-pointer items-center justify-center rounded-xl bg-emerald-700 p-3 text-white shadow-xs transition duration-200 hover:bg-emerald-800"
                        : "inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition duration-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                    }
                  >
                    <BiLike size={18} />
                  </button>
                  <small className="text-sm font-semibold text-slate-700">
                    {likes}
                  </small>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setDislike((prev) => !prev);
                      setDislikes((prev) => {
                        return disLike ? prev - 1 : prev + 1;
                      });
                    }}
                    className={
                      disLike
                        ? "inline-flex cursor-pointer items-center justify-center rounded-xl bg-rose-600 p-3 text-white shadow-xs transition duration-200 hover:bg-rose-700"
                        : "inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                    }
                  >
                    <FaRegThumbsDown size={18} />
                  </button>
                  <small className="text-sm font-semibold text-slate-700">
                    {disLikesp}
                  </small>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setShares((prev) => prev + 1)}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition duration-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <FaShareSquare size={18} />
                  </button>
                  <small className="text-sm font-semibold text-slate-700">
                    {shares}
                  </small>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={fetchCoomet}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700 transition duration-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <FaCommentAlt size={18} />
                  </button>
                  <small className="text-sm font-semibold text-slate-700">
                    {commentsNum}
                  </small>
                </div>
              </section>
            </div>
          ) : (
            <div>
              {deletedMessage && (
                <p className="text-center text-lg text-slate-600 my-4">
                  This post has been deleted. 🗑️
                </p>
              )}
              <p className="my-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 py-6 text-center text-base font-medium text-slate-600">
                No post
              </p>
            </div>
          )}
          <article className="mt-6">
            {loadingComments ? (
              <div className="flex items-center justify-center gap-3 rounded-xl bg-slate-50 py-4 text-sm font-medium text-slate-600 animate-pulse">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-600"></div>
                  <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-600"></div>
                  <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-600"></div>
                </div>
                <p>Loading....</p>
              </div>
            ) : (
              resadComnts && (
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
                  {Comments}
                  <section className="flex  gap-2 mt-8">
                    <input
                      type="text"
                      placeholder="Write your comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-emerald-600 focus:outline-none "
                    />
                    <button
                      className={`border border-slate-300 py-1.5 px-3 rounded-xl font-semibold  transition-transform duration-75 ${newComment ? "hover:bg-emerald-600" : "hover:bg-slate-200"}   ${newComment && "bg-emerald-700 text-white"} cursor-pointer`}
                      onClick={addNewComment}
                    >
                      Send
                    </button>
                  </section>
                </div>
              )
            )}
          </article>
        </section>
      </div>
    </>
  );
}

export default PostDetails;
