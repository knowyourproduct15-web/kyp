"use client";

import { useState, useEffect, useRef } from "react";
import BrandItem from "./BrandItem";

interface Brand {
  Brand: string;
  Country: string;
  Contributor?: string;
}

interface Segments {
  [segmentName: string]: Brand[];
}

interface SegmentListProps {
  segments: Segments;
  showToast: (message: string) => void;
}

export default function SegmentList({ segments, showToast }: SegmentListProps) {
  const [openSegment, setOpenSegment] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const brandRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!containerRef.current) return;

      // 1️⃣ Click outside container → collapse
      if (!containerRef.current.contains(target)) {
        setOpenSegment(null);
        return;
      }

      // 2️⃣ Click inside container but not on header → collapse
      if (!target.closest(".segment-header")) {
        setOpenSegment(null);
        return;
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div id="segmentsContainer" ref={containerRef}>
      {Object.keys(segments).map((seg) => {
        const isOpen = openSegment === seg;

        return (
          <div
            key={seg}
            className="segment"
            onClick={(e) => {
              e.stopPropagation(); // prevent collapse when clicking header
              setOpenSegment(isOpen ? null : seg);
            }}
          >
            <div className="segment-header">{seg} ({segments[seg].length})</div>

            <div
              ref={(el) => (brandRefs.current[seg] = el)}
              className="brands"
              style={{
                maxHeight: isOpen
                  ? brandRefs.current[seg]?.scrollHeight + "px"
                  : "0",
                transition: "max-height 0.3s ease",
                overflow: "hidden",
              }}
            >
              {segments[seg].map((b, i) => (
                <BrandItem key={i} brand={b} showToast={showToast} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
