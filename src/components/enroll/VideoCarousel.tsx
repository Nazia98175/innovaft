import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import "swiper/css";
import "swiper/css/navigation";

type Video = {
  thumbnail: string;
  videoUrl: string;
};

const videoData: Video[] = [
  {
    thumbnail: "/images/testimonial-video-5.png",
    videoUrl: "https://www.example.com/videos/video1.mp4",
  },
  {
    thumbnail: "/images/testimonial-video-2.png",
    videoUrl: "https://www.example.com/videos/video2.mp4",
  },
  {
    thumbnail: "/images/testimonial-video-3.png",
    videoUrl: "https://www.example.com/videos/video3.mp4",
  },
  {
    thumbnail: "/images/testimonial-video-4.png",
    videoUrl: "https://www.example.com/videos/video4.mp4",
  },
];

type VideoCardProps = {
  video: Video;
  isPlaying: boolean;
  onPlay: () => void;
  cardWidth: number; // added prop for dynamic width
};

const VideoCard: React.FC<VideoCardProps> = ({
  video,
  isPlaying,
  onPlay,
  cardWidth,
}) => (
  <div
    className="relative flex-shrink-0 mx-auto cursor-pointer rounded-[20px] overflow-hidden"
    style={{ width: `${cardWidth}px`, height: 475 }}
    onClick={onPlay}
  >
    {isPlaying ? (
      <ReactPlayer
        key={video.videoUrl}
        url={video.videoUrl}
        playing
        controls
        width="100%"
        height="100%"
      />
    ) : (
      <div className="relative w-full h-full">
        <Image
          src={video.thumbnail}
          alt="Video thumbnail"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <div
            className="w-18 h-18 rounded-full flex items-center justify-center shadow-xl shadow-white/40"
            style={{
              background: "#1515151A",
              backdropFilter: "blur(22.1px)",
              WebkitBackdropFilter: "blur(22.1px)",
            }}
          >
            <svg width="23" height="26" viewBox="0 0 23 26" fill="none">
              <path
                d="M21.0064 10.9106C22.6633 11.8672 22.6633 14.2587 21.0064 15.2153L4.23063 24.9008C2.57376 25.8573 0.502674 24.6616 0.502674 22.7484V3.37741C0.502674 1.46422 2.57376 0.268478 4.23063 1.22507L21.0064 10.9106Z"
                fill="#FEFEFE"
              />
            </svg>
          </div>
        </div>
      </div>
    )}
  </div>
);

interface ChevronProps {
  onClick: () => void;
  disabled: boolean;
  isWhite: boolean;
}

const NextChevron: React.FC<ChevronProps> = ({
  onClick,
  disabled,
  isWhite,
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label="Next"
    className={`absolute top-1/2 -translate-y-1/2 right-0 md:-right-2 p-3 rounded-full border z-10 cursor-pointer transition hover:scale-105
      ${
        disabled
          ? "bg-white border-blue-600 text-blue-600 cursor-not-allowed"
          : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
      }
    `}
    type="button"
  >
    <svg
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 6l6 6-6 6"
        stroke={disabled ? "#0923AD" : "#fff"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const PrevChevron: React.FC<ChevronProps> = ({
  onClick,
  disabled,
  isWhite,
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label="Previous"
    className={`absolute top-1/2 -translate-y-1/2 left-0 md:-left-2 p-3 rounded-full border z-10 cursor-pointer transition hover:scale-105
      ${
        disabled
          ? "bg-white border-blue-600 text-blue-600 cursor-not-allowed"
          : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
      }
    `}
    type="button"
  >
    <svg
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 18l-6-6 6-6"
        stroke={disabled ? "#0923AD" : "#fff"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const VideoCarousel: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [tabletIndex, setTabletIndex] = useState(0);

  const isLargeDesktop = useMediaQuery({ minWidth: 1100 });
  const isDesktop = useMediaQuery({ minWidth: 1024, maxWidth: 1099 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Decide card width based on screen
  const cardWidth = isLargeDesktop ? 267 : isDesktop ? 220 : 267;

  const visibleCount = isTablet ? 2 : 1;

  const canPrev = tabletIndex > 0;
  const canNext = tabletIndex < videoData.length - visibleCount;

  useEffect(() => {
    setPlayingIndex(null);
  }, [tabletIndex]);

  if (!mounted) return null;

  // Desktop view (large and small)
  if (isLargeDesktop || isDesktop) {
    return (
      <div
        className="flex justify-center gap-6 py-4 max-w-[1440px] mx-auto px-4"
        style={{ overflowX: "hidden" }}
      >
        {videoData.map((video, idx) => (
          <VideoCard
            key={idx}
            video={video}
            isPlaying={playingIndex === idx}
            onPlay={() => setPlayingIndex(idx)}
            cardWidth={cardWidth}
          />
        ))}
      </div>
    );
  }

  // Tablet or mobile: scroll with transition & manual next/prev buttons
  return (
    <div className="w-full px-2 md:px-4 py-4 relative flex justify-center">
      <div
        className="overflow-hidden"
        style={{
          width: isTablet ? `${2 * 267 + 20}px` : `267px`, // 2 videos on tablet, 1 on mobile
        }}
      >
        <div
          className="flex gap-5 transition-transform duration-300 ease-in-out"
          style={{
            transform: `translateX(-${tabletIndex * (267 + 20)}px)`,
          }}
        >
          {videoData.map((video, idx) => (
            <VideoCard
              key={idx}
              video={video}
              isPlaying={playingIndex === idx}
              onPlay={() => setPlayingIndex(idx)}
              cardWidth={267}
            />
          ))}
        </div>
      </div>

      <PrevChevron
        onClick={() => canPrev && setTabletIndex((i) => i - 1)}
        disabled={!canPrev}
        isWhite={canPrev}
      />

      <NextChevron
        onClick={() => canNext && setTabletIndex((i) => i + 1)}
        disabled={!canNext}
        isWhite={canNext}
      />
    </div>
  );
};

export default VideoCarousel;
