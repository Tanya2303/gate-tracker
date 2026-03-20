import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";
import { subjects } from "../data/subjects";
import { useEffect, useState } from "react";
import Heatmap from "../components/Heatmap";

export default function Dashboard() {

  const [pyqData, setPyqData] = useState({});
  const [subjectData, setSubjectData] = useState({});
  const [streakData, setStreakData] = useState({});

  useEffect(() => {
    const pyq = JSON.parse(localStorage.getItem("pyqProgress")) || {};
    const sub = JSON.parse(localStorage.getItem("subjectProgress")) || {};
    const streak = JSON.parse(localStorage.getItem("streakData")) || {};

    setPyqData(pyq);
    setSubjectData(sub);
    setStreakData(streak);
  }, []);

  // ✅ BASIC CALCULATIONS

  const totalSubjects = Object.keys(subjects).length;

  const completedSubjects = Object.values(subjectData).filter(
    (s) => s?.completed
  ).length;

  const totalPYQs = 16 * totalSubjects;

  const solvedPYQs = Object.values(pyqData).reduce(
    (acc, arr) => acc + (arr?.length || 0),
    0
  );

  const subjectPercent = Math.round(
    (completedSubjects / totalSubjects) * 100 || 0
  );

  const pyqPercent = Math.round(
    (solvedPYQs / totalPYQs) * 100 || 0
  );

  // ✅ 🔥 STREAK CALCULATION

  const getCurrentStreak = () => {
    let streak = 0;
    let today = new Date();

    while (true) {
      const key = today.toISOString().split("T")[0];

      if (streakData[key]) {
        streak++;
        today.setDate(today.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  const currentStreak = getCurrentStreak();

  // ✅ WEAK SUBJECTS

  const weakSubjects = Object.entries(subjects)
    .map(([id, sub]) => {
      const done = subjectData[id]?.completed ? 1 : 0;
      return { name: sub.name, score: done };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 4);

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="min-h-screen bg-white/20 backdrop-blur-md">

        <Navbar />

        <div className="max-w-6xl mx-auto px-6 py-12">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900">
              Dashboard
            </h1>

            <div className="bg-black/60 text-white px-6 py-2 rounded-full shadow">
              GATE 2027 → 324 days left
            </div>
          </div>

          {/* STATS */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">

            <div className="glass-card">
              <p className="text-gray-600">Subjects Completed</p>
              <h2 className="text-3xl font-bold">
                {completedSubjects} / {totalSubjects}
              </h2>
            </div>

            <div className="glass-card">
              <p className="text-gray-600">PYQs Solved</p>
              <h2 className="text-3xl font-bold">
                {solvedPYQs} / {totalPYQs}
              </h2>
            </div>

            <div className="glass-card">
              <p className="text-gray-600">Mock Average Score</p>
              <h2 className="text-3xl font-bold">0</h2>
            </div>

            <div className="glass-card">
              <p className="text-gray-600">Study Streak</p>
              <h2 className="text-3xl font-bold">
                🔥 {currentStreak} days
              </h2>
            </div>

          </div>

          {/* 🔥 HEATMAP */}
          <div className="glass-card mb-10">

            <h2 className="font-semibold mb-6">
              Streak Heatmap
            </h2>

            <Heatmap />

          </div>

          {/* OVERALL */}
          <div className="glass-card mb-10">

            <h2 className="font-semibold mb-6">
              Overall Preparation
            </h2>

            {/* SUBJECT */}
            <div className="mb-5">
              <div className="flex justify-between text-sm">
                <span>Subject Completion</span>
                <span>{subjectPercent}%</span>
              </div>

              <div className="h-3 bg-gray-300 rounded-full">
                <div
                  className="h-3 bg-[#B72E5C] rounded-full transition-all"
                  style={{ width: `${subjectPercent}%` }}
                />
              </div>
            </div>

            {/* PYQ */}
            <div>
              <div className="flex justify-between text-sm">
                <span>PYQ Completion</span>
                <span>{pyqPercent}%</span>
              </div>

              <div className="h-3 bg-gray-300 rounded-full">
                <div
                  className="h-3 bg-[#B72E5C] rounded-full transition-all"
                  style={{ width: `${pyqPercent}%` }}
                />
              </div>
            </div>

          </div>

          {/* WEAK TOPICS */}
          {/* <div className="glass-card mb-10">

            <h2 className="font-semibold mb-4">
              Weak Topics
            </h2>

            {weakSubjects.map((s, i) => (
              <div
                key={i}
                className="flex justify-between p-3 rounded-lg border border-red-200 mb-2 bg-white/40"
              >
                <span>{s.name}</span>
                <span className="text-sm text-gray-500">Low</span>
              </div>
            ))}

          </div> */}

        </div>

      </div>
    </div>
  );
}