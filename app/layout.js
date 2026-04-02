import { Outfit } from "next/font/google";
import "./globals.css";

// Noob Explanation: This loads the modern 'Outfit' font from Google Fonts.
// It's like picking a custom font for your letter to make it look professional!
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "600", "800"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Riverine Heritage | Rural Fisherman's Portfolio",
  description: "A celebration of traditional river fishing, local freshwater species, and the heritage of rural angling communities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
