import React, { useState, useEffect } from "react";
import { useCompilerContextProvider } from "../store/CompilerContext";
import compilerLogo from "../../assets/compilerlogo1.png";

export default function NavigationBar() {
  // State to control the visibility of the mobile dropdown menu
  const [selectedLang, setSelectedLang] = useState("Python");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { languages, setCurrentLanguage, setCurrentExtention } =
    useCompilerContextProvider();

  const handleLangSelect = async (langName, langExt) => {
    setSelectedLang(langName);
    setCurrentLanguage(langName);
    setCurrentExtention(langExt);
    // Close the dropdown after selecting a language on mobile
    setIsDropdownOpen(false);
  };

  const selectedLanguage = languages.find((lang) => lang.name === selectedLang);

  return (
    <div className="h-20 flex justify-between items-center bg-gray-800 shadow-xl text-white px-4 xl:px-10 relative">
      <img
        src={compilerLogo}
        alt="Compiler Logo"
        className="h-20 w-20 object-contain" // Better sizing
      />

      {/* --- Desktop View: Show all icons (Visible on screens >= xl) --- */}
      <div className="hidden xl:flex space-x-4 items-center">
        {languages.map((lang) => (
          <a
            href={lang.name}
            key={lang.name}
            onClick={(e) => {
              e.preventDefault(); // Prevent page reload
              handleLangSelect(lang.name, lang.ext);
            }}
            className={`p-2 rounded-lg transition border-2 ${
              selectedLang === lang.name
                ? "bg-blue-600 border-blue-400 scale-105"
                : "bg-gray-700 border-gray-700 hover:bg-gray-600 hover:border-blue-500"
            }`}
            title={lang.name} // Added for better accessibility and hover hint
          >
            <img
              src={lang.icon}
              alt={lang.name}
              className="w-8 h-8 xl:w-10 xl:h-10"
            />
            {/* Removed <span>{lang.name}</span> to keep the horizontal bar clean */}
          </a>
        ))}
      </div>

      {/* --- Mobile View: Dropdown (Visible on screens < xl) --- */}
      <div className="relative xl:hidden">
        {/* Dropdown Button - Displays the currently selected language */}
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition"
        >
          {/* Show icon and name of the currently selected language */}
          {selectedLanguage && (
            <>
              <img
                src={selectedLanguage.icon}
                alt={selectedLanguage.name}
                className="w-8 h-8"
              />
              <span className="font-semibold">{selectedLanguage.name}</span>
            </>
          )}
          {/* Dropdown Arrow icon */}
          <svg
            className="w-4 h-4 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isDropdownOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
            ></path>
          </svg>
        </button>

        {/* Dropdown Menu List */}
        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-gray-700 rounded-xl shadow-xl z-50">
            {languages.map((lang) => (
              <a
                href={lang.name}
                key={lang.name}
                onClick={(e) => {
                  e.preventDefault(); // Prevent page reload
                  handleLangSelect(lang.name, lang.ext);
                }}
                className={`flex items-center gap-3 px-4 py-2 text-sm transition ${
                  selectedLang === lang.name
                    ? "bg-gray-600 text-blue-300 font-bold"
                    : "text-white hover:bg-gray-600"
                }`}
              >
                <img src={lang.icon} alt={lang.name} className="w-6 h-6" />
                <span>{lang.name}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
