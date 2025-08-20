"use client";
import React from "react";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <div className="p-4 text-center justify-center text-xs text-neutral-500 border-t border-neutral-100">
      <span className="font-semibold">{year}</span> · <span className="font-semibold">Tope Adekeye</span> — Built by{" "}
      <a
        href="https://www.linkedin.com/in/oyelade-david/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-neutral-700"
      >
        Drimdave
      </a>
    </div>
  );
};
