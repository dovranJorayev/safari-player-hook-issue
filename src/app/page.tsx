import { Player } from "@/shared/lib";
import clsx from "clsx";

export default function Home() {
  return (
    <div
      className={clsx(
        "items-center justify-items-center",
        "h-screen",
        "font-[var(--font-geist-sans)]"
      )}
    >
      <main className="flex flex-col w-full h-full">
        <Player
          src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
          className="w-full"
        />
      </main>
    </div>
  );
}
