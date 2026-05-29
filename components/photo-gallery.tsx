"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const sizeClasses = {
  sm: "w-32 h-32",
  md: "w-40 h-40 md:w-48 md:h-48",
  lg: "w-48 h-48 md:w-64 md:h-64",
};

interface LightboxProps {
  src: string;
  caption?: string;
  onClose: () => void;
}

function Lightbox({ src, caption, onClose }: LightboxProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
      >
        <X className="w-8 h-8" />
      </button>

      <div
        className="relative flex flex-col items-center mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={caption || "写真"}
          className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg shadow-2xl"
        />
        {caption && (
          <p className="text-white text-center mt-4 text-sm">{caption}</p>
        )}
      </div>
    </div>
  );
}

interface StaticPhotoProps {
  src: string;
  caption?: string;
  size?: "sm" | "md" | "lg";
}

export function StaticPhoto({ src, caption, size = "md" }: StaticPhotoProps) {
  const [open, setOpen] = useState(false);

  const handleClose = useCallback(() => setOpen(false), []);

  return (
    <>
      <div className="flex flex-col gap-2">
        <div
          className={`relative ${sizeClasses[size]} rounded-lg overflow-hidden cursor-zoom-in group`}
          onClick={() => setOpen(true)}
        >
          <Image
            src={src}
            alt={caption || "写真"}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        {caption && (
          <p className="text-xs text-center text-muted-foreground">{caption}</p>
        )}
      </div>

      {open && <Lightbox src={src} caption={caption} onClose={handleClose} />}
    </>
  );
}

interface StaticGalleryProps {
  srcs: string[];
  captions?: string[];
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StaticGallery({ srcs, captions = [], size = "md", className = "" }: StaticGalleryProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {srcs.map((src, index) => (
        <StaticPhoto key={index} src={src} caption={captions[index]} size={size} />
      ))}
    </div>
  );
}
