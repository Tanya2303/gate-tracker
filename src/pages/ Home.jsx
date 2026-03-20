
import Navbar from "../components/Navbar";
import bg from "../assets/bg-gradient.png";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();
    
    return (
        <div
            className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bg})` }}
        >
            {/* Better glass overlay */}
            <div className="min-h-screen bg-white/30 backdrop-blur-md">

                <Navbar />

                {/* HERO */}
                <div className="text-center pb-18 pt-24 px-4">
                    <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight text-gray-900">
                        Ace Your GATE.
                        <br />
                        Track Your Journey.
                    </h1>

                    <p className="mt-6 text-gray-700 text-xl max-w-xl mx-auto">
                        Your personalized platform for comprehensive GATE preparation.
                    </p>

                    <button className="mt-8 bg-gradient-to-r from-rose-400 to-rose-500 hover:scale-105 hover:shadow-xl text-white px-8 py-3 rounded-xl font-medium transition-all duration-300">
                        Get Started
                    </button>

                    {/* TIMER */}
                    {/* COUNTDOWN CARD */}
                    <div className="mt-10 max-w-2xl mx-auto rounded-2xl bg-white/10 text-black p-8 shadow-2xl border border-white/10 backdrop-blur-xl">

                        <p className="text-sm text-gray-500 mb-2">
                            GATE 2027 Countdown
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold text-black">
                            324 Days Left
                        </h2>

                        <p className="mt-2 text-gray-500">
                            February 7, 2027
                        </p>

                    </div>
                </div>

                {/* BRANCH SECTION */}
                <div className="text-center py-16 px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
                        Select Your GATE Branch
                    </h2>

                    <div className="flex flex-col md:flex-row justify-center gap-10">

                        {/* CARD */}
                        <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 w-80 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                            <h3 className="font-semibold text-gray-900">
                                Computer Science & Engineering
                            </h3>

                            <p className="text-sm text-gray-600 mt-2">
                                Syllabus, Subjects, PYQs
                            </p>

                            <button onClick={() => navigate("/cse")} className="mt-6 bg-gradient-to-r from-rose-400 to-rose-500 hover:scale-105 hover:shadow-xl text-white px-8 py-3 rounded-xl font-medium transition-all duration-300">
                                Choose CSE
                            </button>
                        </div>

                        {/* CARD */}
                        <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 w-80 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                            <h3 className="font-semibold text-gray-900">
                                Data Science & AI
                            </h3>

                            <p className="text-sm text-gray-600 mt-2">
                                Syllabus, Subjects, PYQs
                            </p>

                            <button className="mt-6 bg-gradient-to-r from-rose-400 to-rose-500 hover:scale-105 hover:shadow-xl text-white px-8 py-3 rounded-xl font-medium transition-all duration-300">
                                Choose DA
                            </button>
                        </div>

                    </div>
                </div>

                {/* FEATURES */}
                <div className="mx-6 md:mx-24 mb-16 bg-white/60 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white/40">
                    <h2 className="text-center text-xl font-semibold mb-10 text-gray-900">
                        Powerful Features to Master GATE
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                        {[
                            "Subject-wise Progress Tracker",
                            "Daily Customizable Schedule",
                            "PYQ & Topic Tracker",
                            "Mock Test Analytics"
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-white/80 rounded-xl p-5 shadow hover:shadow-lg transition"
                            >
                                <div className="text-xl mb-2">✨</div>
                                <h3 className="text-sm font-semibold text-gray-800">
                                    {item}
                                </h3>
                                <p className="text-xs text-gray-600 mt-1">
                                    Track and improve your preparation efficiently.
                                </p>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </div>
    );
}