import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-12 py-3 bg-white/10 backdrop-blur-md shadow-sm">

      {/* LOGO */}
      <Link to="/" className="font-semibold text-3xl cursor-pointer">
        GT
      </Link>

      {/* NAV */}
      <div className="space-x-6 text-lg hidden md:flex">
        <Link to="/dashboard" className="hover:text-[#B72E5C]">
          Dashboard
        </Link>
      </div>

      {/* RIGHT */}
      <button className="bg-white/60 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/80 transition">
        Login/Signup
      </button>

    </div>
  );
}