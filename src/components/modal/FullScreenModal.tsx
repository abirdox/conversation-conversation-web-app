import React from "react";
import { useTheme } from "../../context/ThemeContext";

interface FullScreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const FullScreenModal: React.FC<FullScreenModalProps> = ({ isOpen, onClose, children }) => {
  const { theme } = useTheme();

  if (!isOpen) return null;

  const headerTextColor =
    theme === "romantic" ? "text-[var(--romantic-primary)]" : "text-blue-600";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 w-full h-full md:w-[80%] md:h-[80%] md:m-[5%] rounded-md relative shadow-lg"
        style={{
          boxShadow: `0 0 10px rgba(128, 128, 128, 0.2)` // gray with 20% opacity
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            ← Back
          </button>

          <h1 className={`text-3xl font-bold ${headerTextColor}`}>MuMu</h1>

          <button
            onClick={onClose}
            className="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="h-[calc(100%-64px)] overflow-auto p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default FullScreenModal;
