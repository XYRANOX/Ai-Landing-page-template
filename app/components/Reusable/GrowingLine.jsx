// components/GrowingLine.jsx
import React from "react";

const GrowingLine = ({
  width = "6px",
  height = "100px",
  color = "bg-purple-500",
  duration = "2s",
  top,
  bottom,
  left,
  right,
  translateX = "0",
  translateY = "0",
}) => {
  const positionStyle = {
    top,
    bottom,
    left,
    right,
    transform: `translate(${translateX}, ${translateY})`,
    width,
    height,
  };

  return (
    <div className="absolute overflow-hidden z-10" style={positionStyle}>
      <div
        className={`${color} grow-loop absolute bottom-0 w-full h-full`}
        style={{ animationDuration: duration }}
      ></div>
    </div>
  );
};

export default GrowingLine;
