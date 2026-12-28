
import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";

export default function WebsiteLayout() {
  return (
    <div className="min-h-screen bg-midnight text-white">
      <Navbar />

      <div className="pt-20">
        <Outlet />
      </div>
    </div>
  );
}
