// import React, { useEffect } from 'react'
// import { useState } from 'react'

// const Editorial = ({secureUrl , thubnailUrl , duration}) => {

//     const videoRef = useRef(null);
//     const [isPlaying, setisPlaying] = useState(false);
//     const [currentTime, setcurrentTime] = useState(0);
//     const [isHovering, setisHovering] = useState(false);

//     const formatTime = (seconds) => {
//         const mins = Math.floor(seconds / 60);
//         const secs = Math.floor(seconds % 60);
//         return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//     }

//     const togglePlayPause = () => {
//         if(videoRef.current) {
//             if(isPlaying) {
//                 videoRef.current.pause();
//             } else {
//                 videoRef.current.play();
//             }

//             setisPlaying(!isPlaying);
//         }
//     };

//     useEffect(() => {

//         const video = videoRef.current;

//         const handleTimeUpdate = () => {

//             if(video) {
//                 setcurrentTime(video.currentTime);
//             };

//             if(video) {
//                 video.addEventListener('timeupdate',handleTimeUpdate);
//                 return () => video.removeEventListener('timeupdate',handleTimeUpdate);
//             }
//         }

//     },[]);

//   return (
//     <div>

//     </div>
//   )
// }

// export default Editorial

import React, { useEffect, useRef, useState } from "react";

const Editorial = ({ secureUrl, thumbnailUrl, duration }) => {
  const videoRef = useRef(null);
  const [isPlaying, setisPlaying] = useState(false);
  const [currentTime, setcurrentTime] = useState(0);
  const [isHovering, setisHovering] = useState(false);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setisPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    const handleTimeUpdate = () => {
      if (video) {
        setcurrentTime(video.currentTime);
      }
    };

    if (video) {
      video.addEventListener("timeupdate", handleTimeUpdate);
      return () => video.removeEventListener("timeupdate", handleTimeUpdate);
    }
  }, []);

  return (
    <div
      className="relative w-full max-w-3xl mx-auto rounded-xl overflow-hidden shadow-lg bg-slate-900 border border-slate-700"
      onMouseEnter={() => setisHovering(true)}
      onMouseLeave={() => setisHovering(false)}
    >
      {/* Video or Thumbnail */}
      <div className="relative">
        {!isPlaying && thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt="Thumbnail"
            className="w-full object-cover cursor-pointer transition-all duration-300 hover:brightness-75"
            onClick={togglePlayPause}
          />
        ) : (
          <video
            ref={videoRef}
            src={secureUrl}
            className="w-full cursor-pointer"
            onClick={togglePlayPause}
          />
        )}

        {/* Overlay Play Button */}
        {!isPlaying && (
          <button
            onClick={togglePlayPause}
            className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/50 transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 text-white drop-shadow-lg"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        )}
      </div>

      {/* Controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 px-4 pb-3 pt-2 bg-gradient-to-t from-black/70 to-transparent transition-all duration-300 ${
          isHovering ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Progress Bar */}
        <div className="w-full bg-gray-600/40 h-2 rounded-full overflow-hidden mb-2">
          <div
            className="bg-purple-500 h-2 rounded-full transition-all"
            style={{
              width: `${(currentTime / duration) * 100}%`,
            }}
          ></div>
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-between text-white text-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlayPause}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"
            >
              {isPlaying ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <span className="text-gray-300">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <span className="text-gray-400 text-xs pr-1">HD</span>
        </div>
      </div>
    </div>
  );
};

export default Editorial;
