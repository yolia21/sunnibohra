"use client";

import React from "react";
import { HeritageArtifact } from "@/data/artifacts";

interface ArchivalPlateProps {
  artifact: HeritageArtifact;
  className?: string;
}

export function ArchivalPlate({ artifact, className = "" }: ArchivalPlateProps) {
  if (artifact.imageDataUrl) {
    return (
      <div
        className={`relative overflow-hidden bg-sand/70 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artifact.imageDataUrl}
          alt={artifact.title}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-indigo-ink/10" />
      </div>
    );
  }

  const accent = artifact.plateAccent || "#1B2A4A";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3ECE0] via-[#EFE6D5] to-[#E5D7BF] ${className}`}
    >
      {/* Subtle museum plate frame */}
      <svg
        viewBox="0 0 400 260"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="14"
          width="372"
          height="232"
          rx="4"
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <rect
          x="20"
          y="20"
          width="360"
          height="220"
          rx="2"
          stroke="#B8860B"
          strokeOpacity="0.4"
          strokeWidth="0.8"
          strokeDasharray="4 4"
        />

        {/* Motif Graphics */}
        {artifact.plateMotif === "arch" && (
          <g stroke={accent} strokeWidth="1.6" strokeOpacity="0.85">
            <path d="M125 220V125C125 85 162 62 200 45C238 62 275 85 275 125V220" />
            <path
              d="M148 220V134C148 104 172 86 200 72C228 86 252 104 252 134V220"
              stroke="#B8860B"
            />
            <path d="M90 220H310" strokeWidth="1.2" />
            <path d="M108 220V100M108 100L116 82L124 100V220" strokeOpacity="0.55" />
            <path d="M276 220V100M276 100L284 82L292 100V220" strokeOpacity="0.55" />
            <circle cx="200" cy="118" r="14" stroke="#B8860B" />
            <path d="M200 104V132M186 118H214" strokeOpacity="0.4" />
          </g>
        )}

        {artifact.plateMotif === "ledger" && (
          <g>
            <rect
              x="120"
              y="48"
              width="160"
              height="164"
              rx="3"
              fill="#9E4733"
              fillOpacity="0.14"
              stroke={accent}
              strokeWidth="1.6"
            />
            <line x1="150" y1="48" x2="150" y2="212" stroke="#B8860B" strokeWidth="1.5" />
            <line x1="164" y1="80" x2="262" y2="80" stroke={accent} strokeOpacity="0.5" />
            <line x1="164" y1="104" x2="262" y2="104" stroke={accent} strokeOpacity="0.4" />
            <line x1="164" y1="128" x2="245" y2="128" stroke={accent} strokeOpacity="0.4" />
            <line x1="164" y1="152" x2="258" y2="152" stroke={accent} strokeOpacity="0.4" />
            <line x1="164" y1="176" x2="232" y2="176" stroke={accent} strokeOpacity="0.4" />
            <circle cx="135" cy="90" r="3" fill="#B8860B" />
            <circle cx="135" cy="130" r="3" fill="#B8860B" />
            <circle cx="135" cy="170" r="3" fill="#B8860B" />
          </g>
        )}

        {artifact.plateMotif === "ship" && (
          <g stroke={accent} strokeWidth="1.5">
            <path d="M90 185C120 175 150 195 180 185C210 175 240 195 270 185C295 177 310 185 320 185" stroke="#B8860B" />
            <path d="M125 162H275L255 182H145L125 162Z" fill={accent} fillOpacity="0.12" />
            <path d="M195 162V72" strokeWidth="1.8" />
            <path d="M195 78L265 135L195 148Z" fill="#B8860B" fillOpacity="0.18" />
            <path d="M195 92L140 142L195 148Z" fill={accent} fillOpacity="0.1" />
            <circle cx="295" cy="76" r="14" stroke="#B8860B" strokeDasharray="3 3" />
          </g>
        )}

        {artifact.plateMotif === "calligraphy" && (
          <g>
            <rect
              x="110"
              y="46"
              width="180"
              height="168"
              rx="6"
              fill="#FDFBF7"
              fillOpacity="0.7"
              stroke={accent}
              strokeWidth="1.5"
            />
            <path
              d="M145 92C168 78 190 105 215 88C232 76 248 84 256 92"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M140 124C175 112 210 136 258 122"
              stroke="#B8860B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M150 154H250M165 174H235"
              stroke={accent}
              strokeOpacity="0.45"
              strokeWidth="1.3"
            />
            <circle cx="200" cy="64" r="7" stroke="#B8860B" strokeWidth="1.2" />
          </g>
        )}

        {artifact.plateMotif === "textile" && (
          <g stroke={accent} strokeWidth="1.2">
            <rect x="95" y="52" width="210" height="156" fill="#B8860B" fillOpacity="0.1" stroke="#B8860B" strokeWidth="1.5" />
            <path d="M125 130L165 90L205 130L165 170Z" fill={accent} fillOpacity="0.1" />
            <path d="M195 130L235 90L275 130L235 170Z" fill={accent} fillOpacity="0.1" />
            <circle cx="165" cy="130" r="8" fill="#B8860B" fillOpacity="0.5" />
            <circle cx="235" cy="130" r="8" fill="#B8860B" fillOpacity="0.5" />
          </g>
        )}

        {artifact.plateMotif === "portrait" && (
          <g>
            <ellipse cx="200" cy="130" rx="68" ry="82" fill={accent} fillOpacity="0.09" stroke={accent} strokeWidth="1.6" />
            <ellipse cx="200" cy="130" rx="60" ry="74" stroke="#B8860B" strokeDasharray="3 3" />
            <circle cx="200" cy="108" r="20" stroke={accent} strokeWidth="1.5" />
            <path d="M164 176C168 150 184 140 200 140C216 140 232 150 236 176" stroke={accent} strokeWidth="1.5" />
          </g>
        )}

        {artifact.plateMotif === "audio" && (
          <g stroke={accent} strokeWidth="2.2" strokeLinecap="round">
            {[115, 132, 149, 166, 183, 200, 217, 234, 251, 268, 285].map(
              (x, idx) => {
                const heights = [18, 34, 52, 28, 66, 84, 58, 42, 62, 30, 18];
                const h = heights[idx];
                return (
                  <line
                    key={x}
                    x1={x}
                    y1={130 - h / 2}
                    x2={x}
                    y2={130 + h / 2}
                    stroke={idx % 2 === 0 ? accent : "#B8860B"}
                  />
                );
              }
            )}
          </g>
        )}

        {/* Accession Stamp */}
        <text
          x="32"
          y="230"
          fill="#5A524C"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="1"
        >
          PLATE · {artifact.accessionNumber}
        </text>
      </svg>
    </div>
  );
}
