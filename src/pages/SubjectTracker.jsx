import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";
import { useNavigate } from "react-router-dom";
import { subjects } from "../data/subjects";

export default function SubjectTracker() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="min-h-screen bg-white/20 backdrop-blur-sm">

        <Navbar />

        <div className="max-w-6xl mx-auto px-6 py-16">

          <div className="relative">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
              Subject-wise Tracker
            </h1>

            <button
              className="bg-white/60 backdrop-blur-md border border-white/40 px-4 py-2 rounded-lg shadow hover:bg-white/80 absolute top-0 right-0"
              onClick={() => navigate("/cse")}
            >
              ← Back
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            {Object.entries(subjects).map(([id, sub]) => (
              <div
                key={id}
                onClick={() => navigate(`/subject/${id}`)}
                className="bg-white/50 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#B72E5C]/10 text-[#B72E5C] mb-4">
                  📘
                </div>

                <h2 className="text-lg font-semibold text-gray-900">
                  {sub.name}
                </h2>

                <p className="text-sm text-gray-600 mt-2">
                  {sub.desc}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}