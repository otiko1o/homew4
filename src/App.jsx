import React, { useRef } from "react";

export default function App() {
  const imgRef = useRef(null);
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    imgRef.current.style.transform = "scale(1.2)";
    imgRef.current.style.transition = "transform 0.3s ease";
  };

  const handleMouseLeave = () => {
    imgRef.current.style.transform = "scale(1)";
  };

  const handlePlayPause = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  const handleForward = () => {
    videoRef.current.currentTime += 5;
  };

  const handleBackward = () => {
    videoRef.current.currentTime -= 5;
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2> useRef მაგალითი — სურათი და ვიდეო</h2>

      <img
        ref={imgRef}
        src="https://via.placeholder.com/300"
        alt="example"
        style={{
          width: "300px",
          borderRadius: "15px",
          cursor: "pointer",
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />

      <hr style={{ margin: "40px 0" }} />

     
      <video
        ref={videoRef}
        width="400"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        style={{ borderRadius: "15px" }}
      ></video>

      <div style={{ marginTop: "20px" }}>
        <button onClick={handlePlayPause}> Play /  Pause</button>
        <button onClick={handleBackward}> -5s</button>
        <button onClick={handleForward}> +5s</button>
      </div>
    </div>
  );
}
