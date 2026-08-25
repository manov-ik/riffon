import React, { useEffect, useRef, useState } from "react";
import Riff from "./Riff";

const Feed = ({ data, feed }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const feedRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const container = feedRef.current;

    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        const index = Number(visible.target.dataset.index);

        setCurrentIndex((previousIndex) => {
          if (previousIndex !== index) {
            console.log("Current Riff:", data[index]);
          }

          return index;
        });
      },
      {
        root: container,
        threshold: 0.6,
      },
    );

    const riffs = container.querySelectorAll(".riff");

    riffs.forEach((riff) => observer.observe(riff));

    return () => {
      observer.disconnect();
    };
  }, [data]);

  useEffect(() => {
    const audio = audioRef.current;
    const item = data[currentIndex];

    if (!audio || !item?.previewUrl) return;

    // Stop current audio
    audio.pause();

    // Change source
    audio.src = item.previewUrl;

    // Load new source
    audio.load();

    // Play
    audio.play().catch((error) => {
      console.error("Playback failed:", error);
    });

    return () => {
      audio.pause();
    };
  }, [currentIndex, data]);

  return (
    <div className="h-screen w-full bg-black relative">
      <div className="absolute top-5 left-5 z-20 text-white">Feed: {feed}</div>

      <div
        ref={feedRef}
        className="h-screen w-[30%] mx-auto overflow-y-auto snap-y snap-mandatory scrollbar-hide"
      >
        {data.map((item, index) => (
          <div
            key={item.trackId}
            className="riff h-screen snap-start"
            data-index={index}
          >
            <Riff item={item} isActive={index === currentIndex} />
          </div>
        ))}
      </div>

      {/* ONE audio element for the entire feed */}
      <audio
        ref={audioRef}
        autoPlay
        
        loop
        preload="none"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
      />
    </div>
  );
};

export default Feed;
