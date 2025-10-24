"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Thumbnail component
function Thumbnail({ img, isSelected, onClick }) {
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`
        w-7 h-7 rounded-full flex items-center justify-center
        border-2 border-white relative shadow-md cursor-pointer
        ${isSelected ? "ring-2 ring-offset-1 ring-blue-500" : ""}
      `}
    >
      <div className="w-full h-full rounded-full border-2 border-gray-300 flex items-center justify-center">
        <img src={img} alt="Thumbnail" className="w-5 h-5 rounded-full object-cover" />
      </div>
    </div>
  );
}

// SelectionButton component
function SelectionButton({ label, description, options = [], isActive, onClick, onSelectThumbnail, selectedOption }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-4 py-4 text-left bg-primary text-primary-foreground
        rounded-3xl text-lg font-semibold max-w-full
        transition-all duration-500
        ${isActive ? "w-full h-50" : "w-full sm:w-40 h-15"}
      `}
    >
      {/* Label + thumbnail (shown when inactive) */}
      <div className="relative">
        <div
          className={`absolute left-0 top-0 flex gap-2 items-center transition-opacity ${
            isActive
              ? "opacity-0 duration-0 ease-linear"
              : "opacity-100 ease-in duration-500 delay-300"
          }`}
        >
          <Thumbnail img={selectedOption} isSelected={false} onClick={() => {}} />
          {label}
        </div>
      </div>

      {/* Description + thumbnails (shown when active) */}
      <div
        className={`text-sm font-normal text-primary-foreground transition-opacity ${
          isActive
            ? "opacity-100 ease-in duration-500 delay-300"
            : "opacity-0 duration-0 ease-linear delay-0"
        }`}
      >
        {description || "This is a description ..."}
        <div className="flex gap-2 mt-2">
          {options.map((option, index) => (
            <Thumbnail
              key={index}
              img={option.thumbnail}
              isSelected={selectedOption === option.thumbnail}
              onClick={() => onSelectThumbnail(option)}
            />
          ))}
        </div>
      </div>
    </button>
  );
}

// Main Section
export default function SelectionSection() {
  const [activeButton, setActiveButton] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({
    Board: { thumbnail: "/colors/white.jpg", image: "/tables/boards/white.png" },
    Frame: { thumbnail: "/tables/frames/1.png", image: "/tables/frames/1.png" },
  });

  const buttons = [
    {
      label: "Board",
      description: "Select your preferred color for the desk board.",
      options: [
        { thumbnail: "/colors/white.jpg", image: "/tables/boards/white.png" },
        { thumbnail: "/colors/dark.jpg", image: "/tables/boards/dark.png" },
        { thumbnail: "/colors/light.jpg", image: "/tables/boards/light.png" },
      ],
    },
    {
      label: "Frame",
      description: "Select your preferred frame style for the desk.",
      options: [
        { thumbnail: "/tables/frames/1.png", image: "/tables/frames/1.png" },
        { thumbnail: "/tables/frames/2.png", image: "/tables/frames/2.png" },
        { thumbnail: "/tables/frames/3.png", image: "/tables/frames/3.png" },
        { thumbnail: "/tables/frames/4.png", image: "/tables/frames/4.png" },
        { thumbnail: "/tables/frames/5.png", image: "/tables/frames/5.png" },
      ],
    },
  ];

  const handleClick = (label) => {
    setActiveButton((prev) => (prev === label ? null : label));
  };

  const handleSelectOption = (buttonLabel, option) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [buttonLabel]: option,
    }));
  };

  return (
    <section id="display" className="flex min-h-screen items-center justify-center bg-background py-8 px-4">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Customize Your Desk
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">Select your preference</p>
        </div>

        <div className="bg-secondary rounded-3xl p-4 sm:p-6">
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 sm:gap-10 lg:gap-10">
            {/* Preview Panel - First on mobile, second on desktop */}
            <div className="bg-[#ffffff] lg:col-span-2 flex items-center justify-center h-[300px] sm:h-[400px] lg:h-[calc(100vh-20rem)] rounded-2xl p-4 sm:p-6 relative overflow-hidden order-1 lg:order-2">
              <AnimatePresence mode="wait">
                {activeButton ? (
                  <motion.img
                    key={selectedOptions[activeButton].image}
                    src={selectedOptions[activeButton].image}
                    alt={`${activeButton} - ${selectedOptions[activeButton].thumbnail}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-full max-h-full object-contain"
                  />
                ) : (
                  <motion.img
                    key="default"
                    src="/tables/preview.png"
                    alt="Preview Area"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-full max-h-full object-contain"
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Buttons - Second on mobile, first on desktop */}
            <div className="flex flex-col gap-4 sm:gap-5 order-2 lg:order-1">
              {buttons.map(({ label, description, options }) => (
                <SelectionButton
                  key={label}
                  label={label}
                  description={description}
                  options={options}
                  isActive={activeButton === label}
                  selectedOption={selectedOptions[label].thumbnail}
                  onClick={() => handleClick(label)}
                  onSelectThumbnail={(option) => handleSelectOption(label, option)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}