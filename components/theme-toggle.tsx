"use client";

import { DarkThemeToggle } from "flowbite-react";

export function ThemeToggle() {
  return (
    <DarkThemeToggle
      className="text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
    />
  );
}