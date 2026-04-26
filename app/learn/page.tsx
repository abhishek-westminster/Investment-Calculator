"use client";
import "./index.css";
import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import Results from "./components/Results.jsx";
import { useState } from "react";

type InputState = {
  initialInvestment: number;
  annualInvestment: number;
  expectedReturn: number;
  duration: number;
};

export default function App() {
  const [userInput, setUserInput] = useState<InputState>({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleChange(inputIdentifier: keyof InputState, newValue: string) {
    const numericValue = Number(newValue) || 0;
    setUserInput((prevUserInput) => {
      return { ...prevUserInput, [inputIdentifier]: numericValue };
    });
  }

  return (
    <main className="learn-page">
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      <Results input={userInput} />
    </main>
  );
}
