"use client";
import { useState, useEffect } from "react";
declare global{
  interface window{
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function Home() {
  const [message, setMessage] = useState("Start your AI-powered interview");
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [finished, setFinished] = useState(false);
  const [role, setRole] = useState("frontend");

  const roles = {
    frontend:[
      "What is React?",
      "Explain useState hook",
      "What is virtual DOM?"
    ],
    backend: [
      "What is API?",
      "What is REST?",
      "Explain Node.js"
    ]
  };

  const score = answers.filter((a: string) => a.trim() !== "").length * 10;

  function speak(text: string) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const speechText = event.results[0][0].transcript;

      setAnswers(prev => {
        const updated = [...prev, speechText];

        if (currentQuestion < roles[role].length - 1) {
          setCurrentQuestion(prevQ => prevQ + 1);
        } else {
          setFinished(true);
        }

        return updated;
      });
    };
  }

  useEffect(() => {
    if (started && !finished) {
      const q = roles[role][currentQuestion];
      speak(q);

      const timer = setTimeout(() => {
        startListening();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentQuestion, started]);

  function handleReset() {
    setStarted(false);
    setName("");
    setAnswers([]);
    setCurrentQuestion(0);
    setFinished(false);
  }

  // 🎉 FINISH SCREEN
  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">

        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border border-white/20">

          <h1 className="text-4xl font-bold mb-6 text-center">
            🎉 Interview Completed
          </h1>

          <p className="text-center text-lg mb-2">
            Great job, <span className="font-semibold">{name}</span>
          </p>

          <p className="text-center text-2xl font-bold mb-8">
            Score: {score} / {roles[role].length * 10}
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {answers.map((ans, index) => (
              <div key={index} className="bg-white/10 p-4 rounded-xl">
                <p className="font-semibold mb-1">
                  Q{index + 1}
                </p>
                <p className="text-sm text-gray-300 mb-2">
                  {roles[role][index]}
                </p>
                <p className="text-green-300 text-sm">
                  {ans}
                </p>
              </div>
            ))}
          </div>
// hello
          <div className="flex justify-center mt-10">
            <button
              onClick={handleReset}
              className="bg-gradient-to-r from-green-400 to-green-600 px-8 py-3 rounded-xl text-lg hover:scale-105 transition-all"
            >
              Go Home
            </button>
          </div>

        </div>
      </div>
    );
  }

  // 🎤 INTERVIEW SCREEN
  if (started) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">

        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl p-14 rounded-3xl shadow-2xl border border-white/20 text-white text-center space-y-6">

          <h1 className="text-4xl font-bold">
            Welcome {name} 👋
          </h1>

          <p className="text-gray-200">
            Question {currentQuestion + 1} / {roles[role].length}
          </p>

          <div className="w-full bg-white/20 h-2 rounded-full">
            <div
              className="bg-green-400 h-2 rounded-full transition-all"
              style={{
                width: `${((currentQuestion + 1) / roles[role].length) * 100}%`
              }}
            />
          </div>

          <p className="text-2xl font-semibold mt-4">
            {roles[role][currentQuestion]}
          </p>

          <p className="animate-pulse text-green-300 text-lg">
            🎤 Listening...
          </p>

        </div>
      </div>
    );
  }

  // 🏠 HOME SCREEN
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">

      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl p-14 rounded-3xl shadow-2xl border border-white/20 text-white text-center space-y-6">

        <h1 className="text-5xl font-extrabold">
        Interview Assistant 
        </h1>

        <p className="text-gray-200 text-lg">
          {message}
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-5 py-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-5 py-4 rounded-xl bg-white/20 text-white"
        >
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
        </select>

        <div className="flex gap-4 justify-center">

          <button
            onClick={() => setStarted(true)}
            className="flex-1 bg-gradient-to-r from-pink-500 to-red-500 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-all"
          >
            Start Interview
          </button>

          <button
            onClick={handleReset}
            className="flex-1 bg-gradient-to-r from-green-400 to-green-600 py-4 rounded-xl text-lg hover:scale-105 transition-all"
          >
            Reset
          </button>

        </div>

      </div>
    </div>
  );
}