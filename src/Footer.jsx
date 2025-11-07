import React from "react";

export default function Footer() {
  return (
    <div className="w-full flex justify-center mt-8 lg:mt-0">
      <a
        href="https://github.com/santiago817/Practica-Calificada-2-N-2"
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex items-center justify-center     
          w-full max-w-[370px]                 
          text-center bg-slate-900 text-white font-bold
          border border-white outline-1 outline-slate-900
          shadow-lg shadow-black
          p-1
          cursor-pointer select-none
          hover:bg-red-800 hover:outline-red-800

          lg:w-[370px] lg:absolute lg:top-[85px] lg:right-[-90px] lg:rotate-45 lg:p-2 lg:items-center lg:justify-center 2xl:top-20
        "
      >
        Fork me on GitHub
      </a>
    </div>
  );
}
