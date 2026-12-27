import { FaUserCircle } from "react-icons/fa";
function Comments({ comments }) {
  return (
    <div className="my-6 flex flex-col gap-4">
      <h4 className="mb-1 flex items-center justify-between text-xs font-bold tracking-wider uppercase text-slate-500">
        <span>Comments</span>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700">
          {comments.length}
        </span>
      </h4>
      <section className="flex flex-col gap-3">
        {comments.map((c) => (
          <div
            className="min-w-0 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs transition duration-150 hover:border-emerald-200"
            key={c.id}
          >
            <article className="mb-3 flex items-center gap-3">
              {c.profile ? (
                <img
                  src={c.profile}
                  alt="profile picture"
                  className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover ring-2 ring-emerald-600/10 md:h-12 md:w-12"
                />
              ) : (
                <FaUserCircle className="w-10 h-10 text-gray-400" />
              )}
              <h3 className="min-w-0 truncate text-lg font-semibold text-slate-900 md:text-xl">
                {c.name}
              </h3>
            </article>
            <p className="wrap-break-word text-sm leading-relaxed text-slate-700 md:text-base">
              {c.commen}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Comments;
