
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

export default function WebsiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-midnight">

      <Navbar />

      <div className="flex-1 pt-20">
        <Outlet />
      </div>

      <Footer />

    </div>
  );
}
