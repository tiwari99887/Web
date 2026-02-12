import { useState } from "react";
import Background from "../components/Background";

function SuccessPage() {
  const [bgKey, setBgKey] = useState(0);

  const handleBackgroundClick = () => {
    setBgKey(Math.random()); // change background on outside click
  };

  return (
    <Background randomKey={bgKey} onClick={handleBackgroundClick}>
      <div
        className="bg-white/2 backdrop-blur-md rounded-3xl shadow-2xl p-10 text-center w-[380px]"
        onClick={(e) => e.stopPropagation()} // prevent background change when clicking card
      >
        <div className="text-5xl mb-4 animate-bounce">💖🎉</div>

        <h1 className="text-3xl font-bold text-pink-500 mb-4">
          I KNEW IT!! 😁
        </h1>

        <p className="text-gray-700 leading-relaxed">
          You just made my life brighter and happier by giving me your love and support 💖✨💕  
          <br /><br />
          Thank you for being there by my side and making me feel special every day 💗🫶✨
        </p>
      </div>
    </Background>
  );
}

export default SuccessPage;
