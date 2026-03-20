import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";
import { useNavigate } from "react-router-dom";

export default function CSEPage() {

    const navigate = useNavigate();

  const subjects = [
    { name: "General Aptitude", marks: "15", weight: "15%" },
    { name: "Programming & Data Structures", marks: "12–15", weight: "12–15%" },
    { name: "Operating Systems", marks: "8–10", weight: "8–10%" },
    { name: "Computer Networks", marks: "6–8", weight: "6–8%" },
    { name: "Discrete Mathematics", marks: "8–10", weight: "8–10%" },
    { name: "Engineering Mathematics", marks: "8–10", weight: "8–10%" },
    { name: "Theory of Computation", marks: "6–9", weight: "6–9%" },
    { name: "DBMS", marks: "7–8", weight: "7–8%" },
    { name: "Algorithms", marks: "6–8", weight: "6–8%" },
    { name: "Compiler Design", marks: "~4", weight: "4%" },
    { name: "Digital Logic", marks: "4–6", weight: "4–6%" },
  ];

  return (
    <div
            className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bg})` }}
        >

    <div className="min-h-screen bg-white/20 backdrop-blur-sm">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-16">

        {/* TITLE */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900">
          GATE CSE Syllabus & Weightage
        </h1>

        {/* TABLE */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200 overflow-hidden">

          <table className="w-full text-left">
            <thead className="bg-[#B72E5C] text-white">
              <tr>
                <th className="p-4">Subject</th>
                <th className="p-4">Marks</th>
                <th className="p-4">Weightage</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((sub, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-[#FFF7E5] transition"
                >
                  <td className="p-4 font-medium">{sub.name}</td>
                  <td className="p-4">{sub.marks}</td>
                  <td className="p-4">{sub.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col md:flex-row justify-center gap-6">

          <button onClick={() => navigate("/cse/tracker")} className="bg-[#B72E5C] text-white px-6 py-3 rounded-xl shadow hover:bg-[#9e254d] transition">
            Subject-wise Tracker
          </button>

          <button onClick={() => navigate("/pyq-tracker")} className="bg-gray-900 text-white px-6 py-3 rounded-xl shadow hover:bg-black transition">
            PYQ Tracker
          </button>

        </div>

      </div>
    </div>
    </div>
  );
}