import { useEffect, useState } from "react";

export default function Heatmap() {
  const [data, setData] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("streakData")) || {};
    setData(saved);
  }, []);

  // get last 365 days
  const getDays = () => {
    const days = [];
    const today = new Date();

    for (let i = 364; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      days.push(new Date(d));
    }

    return days;
  };

  const days = getDays();

  // group into weeks
  const weeks = [];
  let week = [];

  days.forEach((day, index) => {
    week.push(day);

    if (day.getDay() === 0 || index === days.length - 1) {
      weeks.push(week);
      week = [];
    }
  });

  // color levels
  const getColor = (date) => {
    const key = date.toISOString().split("T")[0];
    const val = data[key] || 0;

    if (val === 0) return "bg-gray-200/40";
    if (val === 1) return "bg-green-300";
    if (val === 2) return "bg-green-500";
    return "bg-green-700";
  };

  // month labels
  const months = [];
  let lastMonth = "";

  weeks.forEach((week) => {
    const firstDay = week[0];
    const month = firstDay.toLocaleString("default", { month: "short" });

    if (month !== lastMonth) {
      months.push(month);
      lastMonth = month;
    } else {
      months.push("");
    }
  });

  return (
    <div className="overflow-x-auto">

      {/* MONTHS */}
      <div className="flex ml-10 mb-2 text-xs text-gray-600">
        {months.map((m, i) => (
          <div key={i} className="w-4 mr-1 text-center">
            {m}
          </div>
        ))}
      </div>

      <div className="flex">

        {/* DAYS LABEL */}
        <div className="flex flex-col mr-2 text-xs text-gray-600 justify-between">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>

        {/* GRID */}
        <div className="flex gap-[2px]">

          {weeks.map((week, i) => (
            <div key={i} className="flex flex-col gap-[2px]">

              {Array.from({ length: 7 }).map((_, dayIndex) => {
                const date = week[dayIndex];

                return (
                  <div
                    key={dayIndex}
                    className={`w-3 h-3 rounded-sm ${
                      date ? getColor(date) : "bg-transparent"
                    }`}
                    title={
                      date
                        ? date.toISOString().split("T")[0]
                        : ""
                    }
                  />
                );
              })}

            </div>
          ))}

        </div>
      </div>

      {/* LEGEND */}
      <div className="flex justify-end items-center gap-2 mt-3 text-xs text-gray-600">
        <span>Less</span>
        <div className="w-3 h-3 bg-gray-200/40 rounded-sm"></div>
        <div className="w-3 h-3 bg-green-300 rounded-sm"></div>
        <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
        <div className="w-3 h-3 bg-green-700 rounded-sm"></div>
        <span>More</span>
      </div>

    </div>
  );
}