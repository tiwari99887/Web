import { useMemo } from "react";
import bg1 from "../assets/bg1.png";
import bg2 from "../assets/bg2.png";
import bg3 from "../assets/bg3.png";
import bg4 from "../assets/bg4.png";
import bg5 from "../assets/bg5.png";
import bg6 from "../assets/bg6.png";

const images = [bg1, bg2, bg3, bg4, bg5, bg6];

function Background({ children, randomKey, onClick }) {
  const randomImage = useMemo(() => {
    const index = Math.floor(Math.random() * images.length);
    return images[index];
  }, [randomKey]);

  return (
    <div
      onClick={onClick}
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden transition-all duration-700 ease-in-out"
      style={{ backgroundImage: `url(${randomImage})` }}
    >
      {/* Floating Hearts Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <style>
          {`
            @keyframes floatUp {
              0% { transform: translateY(120vh); opacity: 0; }
              10% { opacity: 0.8; }
              100% { transform: translateY(-20vh); opacity: 0; }
            }
          `}
        </style>

        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              fontSize: `${16 + Math.random() * 18}px`,
              animation: `floatUp ${8 + Math.random() * 5}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            🤍
          </span>
        ))}
      </div>

      {children}
    </div>
  );
}

export default Background;
