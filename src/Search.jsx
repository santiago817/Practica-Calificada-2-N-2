import React, { useState } from "react";

export default function Search({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
    setQuery("");
  };

  return (
    <div className="flex justify-center mt-6">
      <form
        onSubmit={handleSubmit}
        className="relative w-64 sm:w-72 md:w-80 lg:w-96"
      >
        <input
          placeholder="Search..."
          className="w-full shadow-lg border-2 border-gray-300 px-5 pr-10 py-3 rounded-xl transition-all outline-none focus:border-blue-500 appearance-none"
          name="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="absolute top-0 right-0 h-full w-10 opacity-0"
        >
          Buscar
        </button>
        <svg
          className="absolute top-3.5 right-3 text-gray-500 pointer-events-none w-5 h-5"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            strokeLinejoin="round"
            strokeLinecap="round"
          ></path>
        </svg>
      </form>
    </div>
  );
}
