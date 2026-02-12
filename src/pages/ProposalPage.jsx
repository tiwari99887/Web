import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Background from "../components/Background";

function ProposalPage() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [bgKey, setBgKey] = useState(0);
  const navigate = useNavigate();
  const noBtnRef = useRef(null);
  const yesBtnRef = useRef(null);

  const messages = [
    "",
    "Are you sure? 🥺",
    "Think again... 💔",
    "Please don’t do this 😭",
    "aeeeeee jiiiii hnnnn bolo ab....bht natak ho gye hai tumhre... 😈💞",
  ];

  const handleNoClick = () => {
    if (noClickCount < 4) {
      setNoClickCount((prev) => prev + 1);
    }
    setBgKey(Math.random()); // change background
  };

  // 👇 change background when clicking outside card
  const handleBackgroundClick = () => {
    setBgKey(Math.random());
  };

  return (
    <Background randomKey={bgKey} onClick={handleBackgroundClick}>
      <div
        className="bg-white/2 backdrop-blur-md rounded-3xl shadow-2xl p-8 sm:p-10 text-center w-[90%] max-w-[380px] relative"
        
        onClick={(e) => e.stopPropagation()} // 👈 prevents outside click trigger
      >
        <div className="text-5xl sm:text-6xl mb-4 animate-bounce">
          🐣💗
        </div>

        <h1 className="text-lg sm:text-xl font-semibold mb-4 text-pink-400">
          Will you be my <br />
          <span className="text-pink-600">Valentine?</span>
        </h1>

        {noClickCount > 0 && (
          <p className="text-red-500 font-semibold mb-4 transition-all duration-300">
            {messages[noClickCount]}
          </p>
        )}

        <div className="relative flex justify-center gap-6 h-24 items-center">
          <button
            ref={yesBtnRef}
            onClick={() => navigate("/yes")}
            className="bg-pink-500 text-white px-6 py-2 rounded-full shadow-md hover:bg-pink-600 transition-all duration-300"
            style={{
              transform: `scale(${1 + noClickCount * 0.4})`,
              position: noClickCount === 4 ? "absolute" : "relative",
              zIndex: noClickCount === 4 ? 10 : 1,
            }}
          >
            Yes 💕
          </button>

          <button
            ref={noBtnRef}
            onClick={handleNoClick}
            className="bg-gray-200 text-black px-6 py-2 rounded-full shadow-md transition-all duration-200"
            style={{
              opacity: noClickCount === 4 ? 0 : 1,
            }}
          >
            No
          </button>
        </div>
      </div>
    </Background>
  );
}

export default ProposalPage;
