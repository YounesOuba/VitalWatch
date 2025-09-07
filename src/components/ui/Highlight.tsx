import React from "react";

interface HighlightProps {
  text: string;
  search: string;
  className?: string;
}

export const Highlight: React.FC<HighlightProps> = ({ text, search, className }) => {
  if (!search) return <>{text}</>;
  const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <span key={i} className={className || "bg-yellow-200 text-black rounded px-1"}>{part}</span>
        ) : (
          part
        )
      )}
    </>
  );
};
