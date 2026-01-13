'use client'
import { useState } from "react";
import Warning from "./components/warning";
import Tests from "./components/tests";
import Date from "./components/date";


export default function Home() {
  const [showWarning, setShowWarning] = useState(true);
  const [showDate, setShowDate] = useState(false);
 
  return (
    <div className="bg--background">
      <main className="">
        {showWarning ? (
          <Warning setShowWarning={setShowWarning} />
        ) : showDate ? (
          <Date />
        ) : (
          <Tests onComplete={() => setShowDate(true)} />
        )}
      </main>
    </div>
  );
}
