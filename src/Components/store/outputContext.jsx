import { createContext, useContext, useEffect, useState } from "react";

export const OutputContext = createContext();

export const OutputProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  function onInputSubmit(value) {
    setInput(value);
  }

  return (
    <OutputContext.Provider
      value={{
        input,
        setInput,
        output,
        setOutput,
        time,
        setTime,
        error,
        setError,
        onInputSubmit,
      }}
    >
      {children}
    </OutputContext.Provider>
  );
};

export const useOutputContextProvider = () => useContext(OutputContext);
