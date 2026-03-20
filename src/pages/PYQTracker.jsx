import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";
import { subjects } from "../data/subjects";
import { useState } from "react";
import {useNavigate } from "react-router-dom";

export default function PYQTracker() {

    const navigate = useNavigate();

  // ✅ 2011 → 2026
  const years = Array.from({ length: 16 }, (_, i) => 2011 + i);

  const [progress, setProgress] = useState({});

  const toggleYear = (subjectId, year) => {
    setProgress((prev) => {
      const subjectYears = prev[subjectId] || [];

      if (subjectYears.includes(year)) {
        return {
          ...prev,
          [subjectId]: subjectYears.filter((y) => y !== year),
        };
      } else {
        return {
          ...prev,
          [subjectId]: [...subjectYears, year],
        };
      }
    });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="min-h-screen bg-white/20 backdrop-blur-md">

        <Navbar />

        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="relative">
            {/* TITLE */}
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900">
            PYQ Tracker
          </h1>
          <button
              className="bg-white/60 backdrop-blur-md border border-white/40 px-4 py-2 rounded-lg shadow hover:bg-white/80 absolute top-0 right-0"
              onClick={() => navigate("/cse")}
            >
              ← Back
            </button>
          </div>

          {/* HEADER */}
          <div className="flex items-center mb-4 px-4">

            <div className="w-56 font-semibold text-gray-700">
              Subject
            </div>

            <div className="flex gap-4 overflow-x-auto text-sm text-gray-600">
              {years.map((year) => (
                <div key={year} className="w-10 text-center">
                  {year}
                </div>
              ))}
            </div>

          </div>

          {/* ROWS */}
          <div className="space-y-4">

            {Object.entries(subjects).map(([id, sub]) => {

              const doneYears = progress[id] || [];

              return (
                <div
                  key={id}
                  className="flex items-center px-4 py-3 rounded-xl bg-white/40 backdrop-blur-xl border border-white/40 shadow-sm"
                >
                  {/* SUBJECT */}
                  <div className="w-56 text-gray-900 text-sm font-medium">
                    {sub.name}
                  </div>

                  {/* YEARS */}
                  <div className="flex gap-4 overflow-x-auto">

                    {years.map((year) => {
                      const isDone = doneYears.includes(year);

                      return (
                        <button
                          key={year}
                          onClick={() => toggleYear(id, year)}
                          className={`
                            w-10 h-10 flex items-center justify-center rounded-lg text-xs font-medium transition-all
                            
                            ${isDone
                              ? "bg-[#B72E5C] text-white shadow-md scale-105"
                              : "bg-white/70 text-gray-700 hover:bg-white hover:scale-105"
                            }
                          `}
                        >
                          {year.toString().slice(2)}
                        </button>
                      );
                    })}

                  </div>

                  {/* OPTIONAL PROGRESS */}
                  <div className="ml-4 text-xs text-gray-600 hidden md:block">
                    {doneYears.length}/{years.length}
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </div>
  );
}