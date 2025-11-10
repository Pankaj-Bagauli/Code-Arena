import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import CodeControler from "./codeControler";
import { useCompilerContextProvider } from "../store/CompilerContext";
import { useOutputContextProvider } from "../store/outputContext";
function CodeArea() {
  const { currentLanguage } = useCompilerContextProvider();
  const [code, setCode] = useState("Hello");
  const { setOutput, setTime, input, setError, setInput } =
    useOutputContextProvider();

  const runCode = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ currentLanguage, code, input }),
      });

      const data = await response.json();
      const { stdout, time, stderr } = data;
      setOutput(stdout);
      setError(stderr);
      setTime(time);
      setInput("");
      console.log(data);
    } catch (error) {
      console.error("error: ", error);
    }
  };

  const getLanguageTemplate = (language) => {
    const templates = {
      Python: `print("Hello World!")\n`,
      Java: `class Main {
    public static void main(String[] args) {
        System.out.println("Hello World!");
    }
}\n`,
      "C++": `#include <iostream>
int main() {
    std::cout << "Hello World!";
    return 0;
}\n`,
      C: `#include <stdio.h>
int main() {
    printf("Hello World!");
    return 0;
}\n`,
      "C#": `using System;
class Program {
    static void Main() {
        Console.WriteLine("Hello World!");
    }
}\n`,
      PHP: `<?php
echo "Hello World!";
?>\n`,
      R: `cat("Hello World!\\n")\n`,
      Go: `package main
import "fmt"
func main() {
    fmt.Println("Hello World!")
}\n`,
      JavaScript: `console.log("Hello World!");\n`,
      Ruby: `puts "Hello World!"\n`,
      Dart: `void main() {
    print("Hello World!");
}\n`,
      Swift: `print("Hello World!")\n`,
      Kotlin: `fun main() {
    println("Hello World!")
}\n`,
      Rust: `fn main() {
    println!("Hello World!");
}\n`,
    };
    return templates[language] || `// Select a language\n`;
  };

  useEffect(() => {
    setCode(getLanguageTemplate(currentLanguage));
  }, [currentLanguage]);

  return (
    <div className="h-full flex flex-col ">
      <CodeControler runCode={runCode} />
      <div className="w-full h-full bg-gray-900 text-white overflow-y-auto">
        <Editor
          height="100%"
          width="100%"
          theme="vs-dark"
          language={currentLanguage}
          value={code}
          onChange={(value) => setCode(value)}
          options={{
            fontSize: 16,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}

export default CodeArea;
