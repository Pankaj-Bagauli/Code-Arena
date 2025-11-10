import { useState, useEffect, useRef } from "react";
import TerminalControler from "./TerminalControler";
import { useOutputContextProvider } from "../store/outputContext";

function Terminal() {
  const [input, setInput] = useState("");
  const { output, time, onInputSubmit, error } = useOutputContextProvider();
  const terminalEndRef = useRef(null);

  // Auto-scroll terminal when new output appears
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [output]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onInputSubmit(input); // send input back to compiler
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0f1114] text-gray-100 overflow-hidden border border-[#222] shadow-inner shadow-black/40">
      <TerminalControler />

      {/* Output Section */}
      <div className="flex-1 overflow-y-auto px-3 py-2 font-mono text-sm tracking-wide">
        <pre className="whitespace-pre-wrap wrap-break-words text-[#00FF9C] leading-relaxed">
          {output ? output : error ? error : "Waiting for code execution..."}
          {/* {output || "Waiting for code execution..."} */}
        </pre>
        {/* <pre className="whitespace-pre-wrap wrap-break-words text-[#00FF9C] leading-relaxed">
          {error ? error : null}
        </pre> */}
        <span className="whitespace-pre-wrap wrap-break-words text-[#6e7f78] leading-relaxed">
          {time ? `Time taken : ${time} sec` : null}
        </span>
        <div ref={terminalEndRef}></div>
      </div>

      {/* Input Section */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#222] bg-[#1a1c20] p-2"
      >
        <span className="text-green-500 font-mono text-sm">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type input and press Enter..."
          className="flex-1 bg-transparent outline-none text-sm font-mono text-gray-200 placeholder-gray-500"
        />
        <button
          type="submit"
          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded-lg transition-all"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default Terminal;
