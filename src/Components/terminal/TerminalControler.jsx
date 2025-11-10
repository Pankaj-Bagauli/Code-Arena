import React from "react";
import { useOutputContextProvider } from "../store/outputContext";

function TerminalControler() {
  const { setTime, setOutput, setError } = useOutputContextProvider();

  const handleClearButton = () => {
    setError("");
    setTime("");
    setOutput("");
  };
  return (
    <div className="h-15 bg-gray-500 border-b border-gray-700 flex justify-between items-center px-4 shadow-md">
      <span className="font-sans text-xl font-medium tracking-wide ">
        Output
      </span>
      <button
        className="relative flex items-center gap-2 bg-red-600 text-white font-semibold px-5 py-2 rounded-lg
                   hover:bg-red-500 hover:shadow-blue-400/50 hover:shadow-md active:scale-95 
                   transition-all duration-200 ease-in-out"
        onClick={handleClearButton}
      >
        <span className="text-l font-bold tracking-wide"> Clear</span>
      </button>
    </div>
  );
}

export default TerminalControler;
