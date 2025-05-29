import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

// Chevron components
const PrevChevron = ({
  onClick,
  disabled,
  isWhite,
}: {
  onClick: () => void;
  disabled: boolean;
  isWhite: boolean;
}) => (
  <button
    aria-label="Previous"
    onClick={onClick}
    disabled={disabled}
    className={`absolute left-0 md:-left-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
      ${
        disabled
          ? "bg-white border-blue-600 text-blue-600"
          : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
      }
    `}
    type="button"
  >
    <svg width={24} height={24} fill="none" viewBox="0 0 24 24">
      <path
        d="M15 18l-6-6 6-6"
        stroke={isWhite ? "#fff" : "#0923AD"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const NextChevron = ({
  onClick,
  disabled,
  isWhite,
}: {
  onClick: () => void;
  disabled: boolean;
  isWhite: boolean;
}) => (
  <button
    aria-label="Next"
    onClick={onClick}
    disabled={disabled}
    className={`absolute right-0 md:-right-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
      ${
        disabled
          ? "bg-white border-blue-600 text-blue-600"
          : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
      }
    `}
    type="button"
  >
    <svg width={24} height={24} fill="none" viewBox="0 0 24 24">
      <path
        d="M9 6l6 6-6 6"
        stroke={isWhite ? "#fff" : "#0923AD"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

// Video type and data
type Video = {
  thumbnail: string;
  videoUrl: string;
};

const videoData: Video[] = [
  {
    thumbnail: "/images/testimonial-video-1.png",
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

// VideoCard component
type VideoCardProps = {
  video: Video;
  isPlaying: boolean;
  onPlay: () => void;
};
const VideoCard: React.FC<VideoCardProps> = ({ video, isPlaying, onPlay }) => (
  <div
    className="relative w-[267px] h-[475px] rounded-[20px] overflow-hidden mx-auto cursor-pointer"
    onClick={onPlay}
  >
    {isPlaying ? (
      <ReactPlayer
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
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: "#1515151A",
              backdropFilter: "blur(22.09157943725586px)",
              WebkitBackdropFilter: "blur(22.09157943725586px)", // For Safari support
            }}
          >
            <div className="flex justify-center items-center bg-transparent">
              <svg
                width="23"
                height="26"
                viewBox="0 0 23 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.0064 10.9106C22.6633 11.8672 22.6633 14.2587 21.0064 15.2153L4.23063 24.9008C2.57376 25.8573 0.502674 24.6616 0.502674 22.7484V3.37741C0.502674 1.46422 2.57376 0.268478 4.23063 1.22507L21.0064 10.9106Z"
                  fill="#FEFEFE"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
);

// Main responsive carousel component
const VideoCarouselRow: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 });

  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [tabletIndex, setTabletIndex] = useState(0);

  if (!mounted) {
    // Optionally, show a skeleton or nothing until mounted
    return null;
  }
  if (isDesktop) {
    // Desktop: show all cards side by side
    return (
      <div className="flex justify-center gap-6 py-4">
        {videoData.map((video, idx) => (
          <VideoCard
            key={idx}
            video={video}
            isPlaying={playingIndex === idx}
            onPlay={() => setPlayingIndex(idx)}
          />
        ))}
      </div>
    );
  }

  if (isTablet) {
    // Tablet: show 2 cards at a time, custom navigation
    const canPrev = tabletIndex > 0;
    const canNext = tabletIndex < videoData.length - 2;
    return (
      <div className="w-full max-w-full mx-auto py-4 px-4 md:px-14 relative flex items-center">
        <PrevChevron
          onClick={() => setTabletIndex((i) => i - 1)}
          disabled={!canPrev}
          isWhite={canPrev}
        />
        <div className="flex justify-center gap-6 w-full">
          {[0, 1].map((offset) => {
            const idx = tabletIndex + offset;
            if (idx >= videoData.length) return null;
            return (
              <VideoCard
                key={idx}
                video={videoData[idx]}
                isPlaying={playingIndex === idx}
                onPlay={() => setPlayingIndex(idx)}
              />
            );
          })}
        </div>
        <NextChevron
          onClick={() => setTabletIndex((i) => i + 1)}
          disabled={!canNext}
          isWhite={canNext}
        />
      </div>
    );
  }

  // Mobile: 1 video at a time, carousel
  return (
    <div className="w-full max-w-xs mx-auto py-4 relative">
      <Carousel
        showThumbs={false}
        showStatus={false}
        infiniteLoop
        emulateTouch
        swipeable
        showArrows={true}
        selectedItem={playingIndex !== null ? playingIndex : undefined}
        onChange={() => setPlayingIndex(null)}
        renderArrowPrev={(onClick, hasPrev, label) =>
          PrevChevron({
            onClick: onClick!,
            disabled: !hasPrev,
            isWhite: hasPrev,
          })
        }
        renderArrowNext={(onClick, hasNext, label) =>
          NextChevron({
            onClick: onClick!,
            disabled: !hasNext,
            isWhite: hasNext,
          })
        }
      >
        {videoData.map((video, idx) => (
          <div key={idx}>
            <VideoCard
              video={video}
              isPlaying={playingIndex === idx}
              onPlay={() => setPlayingIndex(idx)}
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default VideoCarouselRow;
