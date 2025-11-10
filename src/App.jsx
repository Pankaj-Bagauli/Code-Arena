import { useState, useRef, useEffect, useCallback } from "react";
import { CompilerProvider } from "./Components/store/CompilerContext";
import { OutputProvider } from "./Components/store/outputContext";
import CodeArea from "./Components/codeArena/CodeArea";
import Terminal from "./Components/terminal/Terminal";
import NavigationBar from "./Components/languageSelection/NavigationBar";
// Define the breakpoint for switching layout (e.g., 768px for tablets/mobiles)
const BREAKPOINT = 768;

function App() {
  // dividerPosition is the percentage size of the *first* pane (CodeArea)
  const [dividerPosition, setDividerPosition] = useState(50);
  const [orientation, setOrientation] = useState(
    window.innerWidth > BREAKPOINT ? "horizontal" : "vertical"
  );
  const isDragging = useRef(false);

  // --- Screen Size and Orientation Management ---
  const handleResize = useCallback(() => {
    const newOrientation =
      window.innerWidth > BREAKPOINT ? "horizontal" : "vertical";
    if (newOrientation !== orientation) {
      setOrientation(newOrientation);
      // Reset divider position to 50% when orientation changes for a smoother transition
      setDividerPosition(50);
    }
  }, [orientation]);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    // Initial check
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  // --- Dragging Logic ---
  const startDrag = () => (isDragging.current = true);

  const onDrag = (e) => {
    if (!isDragging.current) return;

    // Use window.innerWidth for horizontal drag, window.innerHeight for vertical drag
    const containerSize =
      orientation === "horizontal" ? window.innerWidth : window.innerHeight;
    // Use e.clientX for horizontal drag, e.clientY for vertical drag
    const clientCoord = orientation === "horizontal" ? e.clientX : e.clientY;

    const newPosition = (clientCoord / containerSize) * 100;

    // Constrain the position between 20% and 80%
    if (newPosition > 20 && newPosition < 80) setDividerPosition(newPosition);
  };

  const stopDrag = () => (isDragging.current = false);

  // Determine the cursor style for the divider based on orientation
  const dividerCursor =
    orientation === "horizontal" ? "cursor-col-resize" : "cursor-row-resize";

  // Determine the flex direction for the container based on orientation
  const flexStyle =
    orientation === "horizontal"
      ? "flex-row h-[calc(100vh-5rem)]"
      : "flex-col h-[calc(100vh-5rem)]";

  // Get the size dimension (width or height) to apply to the CodeArea
  const codeAreaSizeStyle =
    orientation === "horizontal"
      ? { width: `${dividerPosition}%` }
      : { height: `${dividerPosition}%` };

  // Get the size dimension (width or height) to apply to the Terminal
  const terminalSizeStyle =
    orientation === "horizontal"
      ? { width: `${100 - dividerPosition}%` }
      : { height: `${100 - dividerPosition}%` };

  return (
    <CompilerProvider>
      <OutputProvider>
        <div
          className="h-screen select-none"
          onMouseMove={onDrag}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          <NavigationBar />

          <div className={`flex ${flexStyle}`}>
            {/* Code Area */}
            <div
              className={orientation === "horizontal" ? "h-full" : "w-full"} // Adjust size class based on orientation
              style={{
                ...codeAreaSizeStyle,
                transition:
                  orientation === "horizontal" ? "width 0.1s" : "height 0.1s",
              }}
            >
              <CodeArea />
            </div>

            {/* Divider / Drag handle */}
            <div
              className={`bg-gray-700 hover:bg-blue-500 ${dividerCursor} ${
                orientation === "horizontal" ? "w-1 h-full" : "h-1 w-full"
              }`}
              onMouseDown={startDrag}
            ></div>

            {/* Terminal */}
            <div
              className={orientation === "horizontal" ? "h-full" : "w-full"} // Adjust size class based on orientation
              style={{
                ...terminalSizeStyle,
                transition:
                  orientation === "horizontal" ? "width 0.1s" : "height 0.1s",
              }}
            >
              <Terminal />
            </div>
          </div>
        </div>
      </OutputProvider>
    </CompilerProvider>
  );
}

export default App;
