import WatchCanvas from "@/components/WatchCanvas";
import CinematicOverlay from "@/components/CinematicOverlay";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-[#D4AF37]/30 selection:text-white cursor-none">
      <CustomCursor />
      {/* 
        The WatchCanvas inherently has a tall height (e.g. 300vh) to allow scrolling.
        We wrap the CinematicOverlay inside the same flow or positioned on top of the sticky element.
        In WatchCanvas, we have a sticky container where the canvas lives.
      */}

      {/* The background is dark, and the scroll sequence manages its own height. */}
      <div className="relative">
        <WatchCanvas
          frameCount={80} // Found exactly 80 frames
          framePath="/assets/frames/Jacob and Co video_"
          frameExtension=".jpg"
        />
      </div>
    </main>
  );
}
