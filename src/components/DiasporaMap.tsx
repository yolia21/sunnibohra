"use client";

import React, { useMemo } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";
import { motion } from "framer-motion";
import {
  DIASPORA_HUBS,
  DiasporaHub,
  GUJARAT_ORIGIN,
  MigrationEraId,
} from "@/data/diaspora";

interface DiasporaMapProps {
  activeEra: MigrationEraId;
  selectedHubId: string;
  onSelectHub: (hub: DiasporaHub) => void;
}

const MAP_WIDTH = 960;
const MAP_HEIGHT = 490;

export function DiasporaMap({
  activeEra,
  selectedHubId,
  onSelectHub,
}: DiasporaMapProps) {
  const { countries, projection, pathGenerator } = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    // Center projection around the Indian Ocean / Eurasia / Atlantic corridor
    const proj = geoNaturalEarth1()
      .center([32, 14])
      .scale(195)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);

    const pathGen = geoPath().projection(proj);
    return {
      countries: geojson.features,
      projection: proj,
      pathGenerator: pathGen,
    };
  }, []);

  const visibleHubs = useMemo(() => {
    return DIASPORA_HUBS.filter(
      (hub) => activeEra === "all" || hub.eras.includes(activeEra)
    );
  }, [activeEra]);

  const gujaratPoint = projection(GUJARAT_ORIGIN) ?? [580, 220];

  const makeCurvedArc = (
    from: [number, number],
    to: [number, number],
    lift = 0.24
  ) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const dist = Math.hypot(dx, dy);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2 - Math.min(90, dist * lift);
    return `M ${from[0]} ${from[1]} Q ${midX} ${midY} ${to[0]} ${to[1]}`;
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-archival-border-strong bg-[#15223C] shadow-xl">
      {/* Subtle Compass Watermark */}
      <div className="pointer-events-none absolute end-4 top-4 z-10 rounded-full border border-brass-bright/30 bg-indigo-ink/80 px-3 py-1 text-[11px] font-medium text-brass-bright backdrop-blur-xs">
        Indian Ocean &amp; Global Diaspora Atlas
      </div>

      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="Interactive Sunni Bohra Global Diaspora Map"
      >
        <defs>
          <radialGradient id="oceanGlow" cx="62%" cy="48%" r="60%">
            <stop offset="0%" stopColor="#243B67" />
            <stop offset="100%" stopColor="#121E36" />
          </radialGradient>
          <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ocean Background */}
        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#oceanGlow)" />

        {/* Subtle Graticule Lines */}
        <g stroke="#C59B27" strokeOpacity="0.08" strokeWidth="0.7">
          {[100, 195, 290, 385].map((y) => (
            <line key={y} x1="0" y1={y} x2={MAP_WIDTH} y2={y} />
          ))}
          {[160, 320, 480, 640, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2={MAP_HEIGHT} />
          ))}
        </g>

        {/* World Continents */}
        <g>
          {countries.map((geo, idx) => (
            <path
              key={(geo.id as string | number) ?? idx}
              d={pathGenerator(geo) ?? ""}
              fill="#2B3D5E"
              stroke="#465D86"
              strokeWidth="0.55"
              className="transition-colors duration-200 hover:fill-[#33486E]"
            />
          ))}
        </g>

        {/* Animated Migration Arcs from Gujarat */}
        <g filter="url(#arcGlow)">
          {visibleHubs
            .filter((h) => !h.isOrigin)
            .map((hub, idx) => {
              const target = projection(hub.coordinates);
              if (!target) return null;
              const isSelected = hub.id === selectedHubId;
              const originPoint =
                activeEra === "1962-burma" &&
                (hub.id === "pakistan" ||
                  hub.id === "united-kingdom" ||
                  hub.id === "malaya-singapore")
                  ? projection([96.16, 16.84]) ?? gujaratPoint
                  : gujaratPoint;

              const d = makeCurvedArc(
                [originPoint[0], originPoint[1]],
                [target[0], target[1]]
              );

              return (
                <motion.path
                  key={`${activeEra}-${hub.id}`}
                  d={d}
                  fill="none"
                  stroke={isSelected ? "#F5D061" : "#C59B27"}
                  strokeWidth={isSelected ? 2.8 : 1.7}
                  strokeOpacity={isSelected ? 1 : 0.72}
                  strokeDasharray={isSelected ? "none" : "5 4"}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: isSelected ? 1 : 0.8 }}
                  transition={{
                    duration: 1.15,
                    delay: idx * 0.08,
                    ease: "easeOut",
                  }}
                />
              );
            })}
        </g>

        {/* Interactive Hub Markers */}
        <g>
          {visibleHubs.map((hub) => {
            const pt = projection(hub.coordinates);
            if (!pt) return null;
            const isSelected = hub.id === selectedHubId;
            const isOrigin = Boolean(hub.isOrigin);

            return (
              <g
                key={hub.id}
                transform={`translate(${pt[0]}, ${pt[1]})`}
                onClick={() => onSelectHub(hub)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${hub.name} dossier`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectHub(hub);
                  }
                }}
              >
                {/* Pulsing ring for active or origin hub */}
                {(isSelected || isOrigin) && (
                  <circle
                    r={isSelected ? 15 : 12}
                    fill={isOrigin ? "#C59B27" : "#F5D061"}
                    fillOpacity="0.22"
                    className="animate-pulse"
                  />
                )}
                <circle
                  r={isOrigin ? 7.5 : isSelected ? 7 : 5.5}
                  fill={isOrigin ? "#C59B27" : isSelected ? "#F5D061" : "#FDFBF7"}
                  stroke="#1B2A4A"
                  strokeWidth="2"
                />
                {/* Crisp Label Pill with smart per-hub offset to prevent collisions */}
                {(() => {
                  const offsets: Record<string, [number, number]> = {
                    pakistan: [-38, -22],
                    gujarat: [34, 22],
                    myanmar: [32, -16],
                    "malaya-singapore": [36, 18],
                  };
                  const [ox, oy] = offsets[hub.id] ?? [0, -14];
                  return (
                    <g transform={`translate(${ox}, ${oy})`}>
                      <rect
                        x="-48"
                        y="-12"
                        width="96"
                        height="17"
                        rx="8.5"
                        fill={isSelected ? "#C59B27" : "#15223C"}
                        fillOpacity={isSelected ? 0.96 : 0.88}
                        stroke={isSelected ? "#FDFBF7" : "#C59B27"}
                        strokeOpacity={isSelected ? 0.9 : 0.4}
                        strokeWidth="0.8"
                      />
                      <text
                        textAnchor="middle"
                        y="0"
                        fill={isSelected ? "#15223C" : "#FDFBF7"}
                        fontSize="8.5"
                        fontWeight="700"
                      >
                        {hub.name.split(" (")[0].slice(0, 17)}
                      </text>
                    </g>
                  );
                })()}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-alabaster/10 bg-indigo-ink px-4 py-2.5 text-xs text-alabaster/75">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brass-bright" />
            Gujarat Heartland Origin
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-alabaster" />
            Global Diaspora Hub (click to inspect)
          </span>
        </div>
        <span className="text-[11px] text-brass-bright">
          Showing {visibleHubs.length} hubs
        </span>
      </div>
    </div>
  );
}
