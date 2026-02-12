import { useMemo } from "react";
import bg1 from "../assets/bg1.png";
import bg2 from "../assets/bg2.png";
import bg3 from "../assets/bg3.png";
import bg4 from "../assets/bg4.png";
import bg5 from "../assets/bg5.png";
import bg6 from "../assets/bg6.png";

const images = [bg1, bg2, bg3, bg4, bg5, bg6];

function Background({ children, randomKey, onClick }) {

  // Pick random image whenever randomKey changes
  const randomImage = useMemo(() => {
    const index = Math.floor(Math.random() * images.length);
    return images[index];
  }, [randomKey]);

  return (
    <div
      onClick={onClick} // 👈 detects outside click
      className="min-h-screen flex items-center justify-center bg-cover bg-center transition-all duration-700 ease-in-out"
      style={{
        backgroundImage: `url(${randomImage})`,
      }}
    >
      {children}
    </div>
  );
}

export default Background;
