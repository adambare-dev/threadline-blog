import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-5xl items-center justify-center px-4 py-12">
      <section className="relative w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-2xl space-y-5">
          <p className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-800">
            Discover · Read · Share
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Home page
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore interesting posts, share your thoughts, like your favorite
            posts, and join the conversation through comments.
          </p>

          <div className="pt-3">
            <Link
              to="/posts"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-8 py-4 text-base font-bold text-white shadow-sm transition duration-150 hover:bg-emerald-800 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-emerald-600/25"
            >
              Explore posts &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
