
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Opening from "./sections/Opening.jsx";
import BirthdayPage from "./sections/BirthdayPage.jsx";

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <AnimatePresence mode="wait">
      {currentPage === 1 ? (
        <Opening
          key="opening"
          onNext={() => setCurrentPage(2)}
        />
      ) : (
        <BirthdayPage
          key="birthday"
          onBack={() => setCurrentPage(1)}
        />
      )}
    </AnimatePresence>
  );
}
