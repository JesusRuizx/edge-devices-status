import { ThemeProvider } from "flowbite-react";
import type { AppProps } from "next/app";
import { twMerge } from "tailwind-merge";

import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <div
        className={twMerge(
          "min-h-full bg-gray-50 font-sans text-gray-900 antialiased dark:bg-gray-900 dark:text-gray-100",
        )}
      >
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  );
}