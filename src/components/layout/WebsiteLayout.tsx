
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

export default function WebsiteLayout() {
  const {pathname}=useLocation()
  return (
    <div className="flex min-h-screen flex-col bg-midnight">

      <a className="sr-only focus:not-sr-only focus:fixed focus:top-1 focus:left-2 focus:z-[200] focus:bg-midnight focus:p-3" href="#content" onClick={e=>{e.preventDefault();document.getElementById("content")?.focus()}}>Skip to content</a>
      <Navbar />

      <div key={pathname} id="content" tabIndex={-1} className="page-enter flex-1 pt-16">
        <Outlet />
      </div>

      <Footer />

    </div>
  );
}
