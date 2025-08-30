"use client";

import clsx from "clsx";
import { useCallback, useRef, useSyncExternalStore } from "react";

export type PlayerProps = {
  src: string;
  className?: string;
};
export const Player = ({ src, className }: PlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentTime = useSyncExternalStore(
    useCallback((onUpdate) => {
      videoRef.current?.addEventListener("timeupdate", onUpdate);
      return () => {
        videoRef.current?.removeEventListener("timeupdate", onUpdate);
      };
    }, []),
    () => Math.round(videoRef.current?.currentTime ?? 0),
    () => Math.round(videoRef.current?.currentTime ?? 0)
  );

  return (
    <div className={clsx("relative", className)}>
      <video
        src={src}
        ref={videoRef}
        muted
        autoPlay
        controls
        className="w-full h-full object-cover"
      />
      <p className="absolute top-0 right-0">{currentTime}</p>
    </div>
  );
};
