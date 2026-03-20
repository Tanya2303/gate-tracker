import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";
import { subjects } from "../data/subjects";
import { useState } from "react";

export default function SubjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const subject = subjects[id];

    const [checkedTopics, setCheckedTopics] = useState([]);
    const [lectures, setLectures] = useState("");
    const [perDay, setPerDay] = useState("");

    if (!subject) {
        return <div className="p-10 text-center">Subject not found</div>;
    }

    // ✅ HANDLE CHECKBOX
    const toggleTopic = (topic) => {
        if (checkedTopics.includes(topic)) {
            setCheckedTopics(checkedTopics.filter((t) => t !== topic));
        } else {
            setCheckedTopics([...checkedTopics, topic]);
        }
    };

    // ✅ PROGRESS %
    const progress =
        (checkedTopics.length / subject.syllabus.length) * 100;

    // ✅ DAYS LOGIC
    const totalLectures = Number(lectures);
    const lecturesPerDay = Number(perDay);

    const totalDays =
        totalLectures && lecturesPerDay
            ? Math.ceil(totalLectures / lecturesPerDay)
            : 0;

    const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);

    return (
        <div
            className="min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="min-h-screen bg-white/20 backdrop-blur-sm">

                <Navbar />

                <div className="max-w-5xl mx-auto px-6 py-8">

                    {/* BACK */}
                    {/* <div className="flex justify-end mb-6">
                        
                    </div> */}

                    <div className="relative">
                        {/* TITLE */}
                        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
                            {subject.name}
                        </h1>
                        <button
                            className="bg-white/60 backdrop-blur-md border border-white/40 px-4 py-2 rounded-lg shadow hover:bg-white/80 absolute top-0 right-0"
                            onClick={() => navigate("/cse")}
                        >
                            ← Back
                        </button>


                    </div>


                    {/* ✅ SYLLABUS CARD */}
                    <div className="bg-white/60 backdrop-blur-xl p-8 rounded-2xl shadow mb-10">

                        <h2 className="text-xl font-semibold mb-4 text-center">
                            Syllabus
                        </h2>

                        <div className="space-y-3">

                            {subject.syllabus.map((topic, i) => (
                                <div
                                    key={i}
                                    className="flex justify-between items-center bg-white/70 px-4 py-2 rounded-lg"
                                >
                                    <span className="text-gray-800">{topic}</span>

                                    <input
                                        type="checkbox"
                                        checked={checkedTopics.includes(topic)}
                                        onChange={() => toggleTopic(topic)}
                                        className="w-4 h-4 accent-[#B72E5C]"
                                    />
                                </div>
                            ))}

                        </div>

                        {/* ✅ PROGRESS BAR */}
                        <div className="mt-6">

                            <div className="h-3 bg-gray-300 rounded-full overflow-hidden">
                                <div
                                    className="h-3 bg-[#B72E5C] transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <p className="text-sm text-center mt-2 text-gray-700">
                                {Math.round(progress)}% Completed
                            </p>

                        </div>

                    </div>

                    {/* ✅ PLAN + PROGRESS */}
                    <div className="gap-6 mb-10">

                        {/* PLAN */}
                        <div className="bg-white/60 backdrop-blur-xl p-6 rounded-2xl shadow">

                            <h2 className="font-semibold mb-4">Plan Your Study</h2>

                            <input
                                type="number"
                                placeholder="Total Lectures"
                                value={lectures}
                                onChange={(e) => setLectures(e.target.value)}

                                // 🚫 disable scroll changing value
                                onWheel={(e) => e.target.blur()}

                                // 🚫 hide arrows
                                className="w-full mb-3 p-3 rounded-lg border focus:ring-2 focus:ring-[#B72E5C] appearance-none"
                            />

                            <input
                                type="number"
                                placeholder="Lectures per day"
                                value={perDay}
                                onChange={(e) => setPerDay(e.target.value)}
                                onWheel={(e) => e.target.blur()}
                                className="w-full mb-3 p-3 rounded-lg border focus:ring-2 focus:ring-[#B72E5C] appearance-none"
                            />

                            <p className="mt-3 text-sm">
                                Total Days: <b>{totalDays}</b>
                            </p>

                        </div>


                    </div>

                    {/* ✅ DAYS */}
                    <div className="space-y-4">

                        {daysArray.map((day) => (
                            <div
                                key={day}
                                className="bg-white/60 backdrop-blur-xl p-4 rounded-xl shadow"
                            >
                                <h3 className="font-semibold mb-2">Day {day}</h3>

                                {Array.from(
                                    { length: lecturesPerDay || 0 },
                                    (_, i) => (
                                        <label key={i} className="block text-sm">
                                            <input type="checkbox" className="mr-2" />
                                            Lecture {i + 1}
                                        </label>
                                    )
                                )}

                            </div>
                        ))}

                    </div>

                </div>
            </div>
        </div>
    );
}