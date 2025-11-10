import { createContext, useContext, useEffect, useState } from "react";

export const CompilerContext = createContext();

export const CompilerProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(["Python"]);
  const [currentExtention, setCurrentExtention] = useState([".py"]);

  const languages = [
    {
      id: 71,
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      ext: ".py",
    },
    {
      id: 62,
      name: "Java",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      ext: ".java",
    },
    {
      id: 54,
      name: "C++",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      ext: ".cpp",
    },
    {
      id: 50,
      name: "C",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      ext: ".c",
    },
    {
      id: 51,
      name: "C#",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
      ext: ".cs",
    },
    {
      id: 68,
      name: "PHP",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      ext: ".php",
    },
    {
      id: 80,
      name: "R",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
      ext: ".r",
    },
    {
      id: 60,
      name: "Go",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
      ext: ".go",
    },
    {
      id: 63,
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      ext: ".js",
    },
    {
      id: 72,
      name: "Ruby",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
      ext: ".ruby",
    },
    {
      id: 90,
      name: "Dart",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
      ext: ".dart",
    },
    {
      id: 83,
      name: "Swift",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
      ext: ".swift",
    },
    {
      id: 78,
      name: "Kotlin",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      ext: ".kt",
    },
    {
      id: 73,
      name: "Rust",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
      ext: ".rs",
    },
  ];

  return (
    <CompilerContext.Provider
      value={{
        languages,
        currentLanguage,
        setCurrentLanguage,
        currentExtention,
        setCurrentExtention,
      }}
    >
      {children}
    </CompilerContext.Provider>
  );
};

export const useCompilerContextProvider = () => useContext(CompilerContext);
