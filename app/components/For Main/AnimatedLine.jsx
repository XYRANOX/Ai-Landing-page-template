import React from "react";

const AnimatedLine = ({ position, background, height = "h-40" }) => {
  return (
    <div
      className={`absolute ${position} w-0.5 ${background} ${height} rounded-full animate-lineGrow z-10`}
    />
  );
};

export default AnimatedLine;
