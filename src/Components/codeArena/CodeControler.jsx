import React, { useState, useEffect } from "react";
import { useCompilerContextProvider } from "../store/CompilerContext";
import { useOutputContextProvider } from "../store/outputContext";

function CodeController({ runCode }) {
  const { currentExtention } = useCompilerContextProvider();
  const { output, error, isLoading } = useOutputContextProvider(); // Add isLoading from context
  const [loader, setLoader] = useState(false);

  // Sync local loader state with context isLoading state
  useEffect(() => {
    if (isLoading !== undefined) {
      setLoader(isLoading);
    }
  }, [isLoading]);

  // Alternative: Auto-detect loading based on output/error changes
  useEffect(() => {
    // If output or error appears, loading is complete
    if (output || error) {
      setLoader(false);
    }
  }, [output, error]);

  async function handleRunButton() {
    setLoader(true);
    try {
      await runCode(); // Assuming runCode is async
    } catch (err) {
      console.error("Error running code:", err);
    } finally {
      // Don't setLoader(false) here - let the context or output/error handle it
    }
  }

  return (
    <div className="h-16.5 bg-gray-500 border-b border-gray-700 flex justify-between items-center px-4 shadow-md">
      <span
        className="font-mono text-xl font-medium tracking-wide h-13 bg-gray-600 flex justify-center
      items-center self-end rounded-t-sm shadow-2xl border border-gray-700 pr-2 pl-2"
      >
        script{currentExtention}
      </span>

      <button
        className={`relative flex items-center justify-center gap-2 text-white font-semibold px-5 py-2 rounded-lg
                   hover:shadow-blue-400/50 hover:shadow-md active:scale-95 
                   transition-all duration-200 ease-in-out ${
                     loader
                       ? "bg-green-700 cursor-not-allowed"
                       : "bg-green-600 hover:bg-green-500"
                   }`}
        onClick={handleRunButton}
        disabled={loader}
      >
        {loader ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm font-bold tracking-wide"></span>
          </>
        ) : (
          <span className="text-l font-bold tracking-wide">Run</span>
        )}
      </button>
    </div>
  );
}

export default CodeController;
