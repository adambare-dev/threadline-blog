import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
function Layout() {
  return (
    <>
      <div className="flex flex-col min-w-screen">
        <Navbar />
        <section className="flex flex-col justify-between min-h-screen">
          <main className=" max-w-6xl w-full p-2">
            <Outlet />
          </main>
          <Footer />
        </section>
      </div>
    </>
  );
}

export default Layout;
