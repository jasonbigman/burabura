"use client";

import { useState, useEffect } from "react";
import { Itinerary } from "@/types";
import { saveItinerary, removeSavedItinerary, isItinerarySaved } from "@/lib/storage";

interface SaveButtonProps {
  itinerary: Itinerary;
}

export default function SaveButton({ itinerary }: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsSaved(isItinerarySaved(itinerary.id));
    setIsLoading(false);
  }, [itinerary.id]);

  const handleToggleSave = () => {
    if (isSaved) {
      removeSavedItinerary(itinerary.id);
      setIsSaved(false);
    } else {
      saveItinerary(itinerary);
      setIsSaved(true);
    }
  };

  if (isLoading) {
    return (
      <button
        disabled
        className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-400"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        Loading...
      </button>
    );
  }

  return (
    <button
      onClick={handleToggleSave}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        isSaved
          ? "bg-orange-600 text-white hover:bg-orange-700"
          : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
      }`}
    >
      <svg
        className="h-5 w-5"
        fill={isSaved ? "currentColor" : "none"}
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
      {isSaved ? "Saved" : "Save Itinerary"}
    </button>
  );
}
