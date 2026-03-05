import "@/styles/globals.css";
import { HeroUIProvider } from "@heroui/react";
import { Rethink_Sans } from "next/font/google";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  variable: "--font-rethink-sans",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <HeroUIProvider>
      <div className={`${rethinkSans.variable} ${rethinkSans.className}`}>
        <Component {...pageProps} />
      </div>
    </HeroUIProvider>
  );
}
