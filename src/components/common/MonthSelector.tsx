"use client";

interface MonthSelectorProps {
  currentMonth: number; // 1-12
  currentYear: number;
  onChange: (year: number, month: number) => void;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const MonthSelector = ({ currentMonth, currentYear, onChange }: MonthSelectorProps) => {
  const handlePrevMonth = () => {
    if (currentMonth === 1) {
      onChange(currentYear - 1, 12);
    } else {
      onChange(currentYear, currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      onChange(currentYear + 1, 1);
    } else {
      onChange(currentYear, currentMonth + 1);
    }
  };

  return (
    <div className="flex items-center justify-center gap-4 bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-4">
      <button
        onClick={handlePrevMonth}
        className="p-2 hover:bg-gray-100 hover:cursor-pointer rounded-lg transition-colors"
        aria-label="Previous month"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-600"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <div className="text-center min-w-[180px]">
        <h2 className="text-xl font-bold text-gray-900">{MONTHS[currentMonth - 1]}</h2>
        <p className="text-sm text-gray-500">{currentYear}</p>
      </div>

      <button
        onClick={handleNextMonth}
        className="p-2 hover:bg-gray-100 hover:cursor-pointer rounded-lg transition-colors"
        aria-label="Next month"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-600"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
};
