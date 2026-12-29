"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { zoom, zoomIdentity, ZoomBehavior } from "d3-zoom";
import { select } from "d3-selection";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";
import { motion } from "framer-motion";
import { Compass, Globe2, Minus, Plus, RotateCcw } from "lucide-react";
import {
  DIASPORA_HUBS,
  DiasporaHub,
  GUJARAT_ORIGIN,
  MIGRATION_ERA_FILTERS,
  MigrationEraId,
} from "@/data/diaspora";

interface DiasporaMapProps {
  activeEra: MigrationEraId;
  selectedHubId: string;
  onSelectHub: (hub: DiasporaHub) => void;
}

const MAP_WIDTH = 980;
const MAP_HEIGHT = 500;

type CameraPreset = "global" | "indian-ocean" | "gujarat";

export function DiasporaMap({
  activeEra,
  selectedHubId,
  onSelectHub,
}: DiasporaMapProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(
    null
  );
  const [transform, setTransform] = useState({ x: 0, y: 0, k: 1 });
  const [activePreset, setActivePreset] = useState<CameraPreset>("global");

  const { countries, projection, pathGenerator } = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    const proj = geoNaturalEarth1()
      .center([28, 14])
      .scale(190)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);

    const pathGen = geoPath().projection(proj);
    return {
      countries: geojson.features,
      projection: proj,
      pathGenerator: pathGen,
    };
  }, []);

  const gujaratPoint = useMemo(
    () => projection(GUJARAT_ORIGIN) ?? [615, 225],
    [projection]
  );

  // Initialize d3-zoom for smooth wheel/pinch zoom and drag-to-pan
  useEffect(() => {
    if (!svgRef.current) return;
    const svgSel = select(svgRef.current);

    const zoomBehavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 5.5])
      .translateExtent([
        [-140, -100],
        [MAP_WIDTH + 140, MAP_HEIGHT + 100],
      ])
      .on("zoom", (event) => {
        const t = event.transform;
        setTransform({ x: t.x, y: t.y, k: t.k });
      });

    zoomBehaviorRef.current = zoomBehavior;
    svgSel.call(zoomBehavior);

    return () => {
      svgSel.on(".zoom", null);
    };
  }, []);

  const applyCamera = useCallback(
    (preset: CameraPreset) => {
      if (!svgRef.current || !zoomBehaviorRef.current) return;
      setActivePreset(preset);
      const svgSel = select(svgRef.current);

      if (preset === "global") {
        svgSel.call(zoomBehaviorRef.current.transform, zoomIdentity);
        return;
      }

      if (preset === "indian-ocean") {
        // Center on Indian Ocean & Arabian Sea (Gulf, East Africa, Gujarat, Mascarenes, Burma)
        const targetPt = projection([64, 4]) ?? [585, 275];
        const k = 1.95;
        const tx = MAP_WIDTH / 2 - targetPt[0] * k;
        const ty = MAP_HEIGHT / 2 - targetPt[1] * k;
        svgSel.call(
          zoomBehaviorRef.current.transform,
          zoomIdentity.translate(tx, ty).scale(k)
        );
        return;
      }

      if (preset === "gujarat") {
        const k = 3.4;
        const tx = MAP_WIDTH / 2 - gujaratPoint[0] * k;
        const ty = MAP_HEIGHT / 2 - gujaratPoint[1] * k;
        svgSel.call(
          zoomBehaviorRef.current.transform,
          zoomIdentity.translate(tx, ty).scale(k)
        );
      }
    },
    [gujaratPoint, projection]
  );

  const handleZoomStep = (factor: number) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    select(svgRef.current).call(zoomBehaviorRef.current.scaleBy, factor);
  };

  const visibleHubs = useMemo(() => {
    return DIASPORA_HUBS.filter(
      (hub) => activeEra === "all" || hub.eras.includes(activeEra)
    );
  }, [activeEra]);

  const activeEraMeta =
    MIGRATION_ERA_FILTERS.find((e) => e.id === activeEra) ??
    MIGRATION_ERA_FILTERS[0];

  const makeCurvedArc = (
    from: [number, number],
    to: [number, number],
    lift = 0.22
  ) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const dist = Math.hypot(dx, dy);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2 - Math.min(85, dist * lift);
    return `M ${from[0]} ${from[1]} Q ${midX} ${midY} ${to[0]} ${to[1]}`;
  };

  // Carefully tuned per-hub label offsets so zero pills overlap dots or neighbor labels
  const labelOffsets: Record<string, [number, number]> = {
    gujarat: [34, 24],
    pakistan: [-44, -22],
    gulf: [-50, 4],
    "east-africa": [-50, 6],
    "south-africa": [0, 24],
    mascarenes: [66, 8],
    myanmar: [42, -18],
    "malaya-singapore": [64, 20],
    "united-kingdom": [0, -20],
    "north-america": [0, -20],
  };

  // Scale-compensated factor so pins and labels stay crisp and legible while zooming in
  const invScale = 1 / Math.pow(transform.k, 0.72);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-archival-border-strong bg-[#132038] shadow-xl">
      {/* Top Toolbar: Camera Presets + Zoom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-alabaster/10 bg-indigo-ink px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "global", label: "Global View" },
              { id: "indian-ocean", label: "Indian Ocean & Gulf" },
              { id: "gujarat", label: "Gujarat Heartland" },
            ] as const
          ).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyCamera(preset.id)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                activePreset === preset.id
                  ? "bg-brass text-alabaster"
                  : "border border-alabaster/20 bg-alabaster/5 text-alabaster/85 hover:border-brass-bright hover:text-alabaster"
              }`}
            >
              {preset.id === "global" ? (
                <Globe2 className="h-3 w-3" />
              ) : (
                <Compass className="h-3 w-3" />
              )}
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleZoomStep(1.35)}
            aria-label="Zoom in"
            title="Zoom in"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-alabaster/20 bg-alabaster/10 text-alabaster transition hover:border-brass-bright hover:bg-brass"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoomStep(1 / 1.35)}
            aria-label="Zoom out"
            title="Zoom out"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-alabaster/20 bg-alabaster/10 text-alabaster transition hover:border-brass-bright hover:bg-brass"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => applyCamera("global")}
            aria-label="Reset map view"
            title="Reset map view"
            className="flex h-7 items-center gap-1 rounded-lg border border-alabaster/20 bg-alabaster/10 px-2 text-[11px] font-medium text-alabaster transition hover:border-brass-bright hover:bg-brass"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Zoomable & Pannable SVG */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="h-auto w-full cursor-grab select-none active:cursor-grabbing"
        role="img"
        aria-label="Interactive Sunni Bohra Global Diaspora Map — scroll to zoom, drag to pan"
      >
        <defs>
          <radialGradient id="oceanGlow" cx="62%" cy="48%" r="62%">
            <stop offset="0%" stopColor="#243B67" />
            <stop offset="100%" stopColor="#101B30" />
          </radialGradient>

          {/* Directional arrowheads for migration arcs */}
          <marker
            id="arrow-gold"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={activeEraMeta.color} />
          </marker>
          <marker
            id="arrow-selected"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#E3775C" />
          </marker>
        </defs>

        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#oceanGlow)" />

        <g
          transform={`translate(${transform.x}, ${transform.y}) scale(${transform.k})`}
        >
          {/* Subtle Graticule Lines */}
          <g stroke="#C59B27" strokeOpacity="0.08" strokeWidth={0.7 / transform.k}>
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
                stroke="#4A6391"
                strokeWidth={0.55 / Math.sqrt(transform.k)}
                className="transition-colors duration-200 hover:fill-[#344A73]"
              />
            ))}
          </g>

          {/* Directional Animated Migration Arcs with Arrowheads */}
          <g>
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

                const strokeColor = isSelected
                  ? "#E3775C"
                  : activeEra === "all"
                    ? hub.routeColor
                    : activeEraMeta.color;

                return (
                  <motion.path
                    key={`${activeEra}-${hub.id}`}
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={(isSelected ? 2.7 : 1.75) * invScale}
                    strokeOpacity={isSelected ? 1 : 0.78}
                    strokeDasharray={isSelected ? "none" : "5 4"}
                    markerEnd={
                      isSelected ? "url(#arrow-selected)" : "url(#arrow-gold)"
                    }
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: isSelected ? 1 : 0.85 }}
                    transition={{
                      duration: 1.05,
                      delay: idx * 0.06,
                      ease: "easeOut",
                    }}
                  />
                );
              })}
          </g>

          {/* Interactive Hub Markers & Dynamic Non-Truncating Labels */}
          <g>
            {visibleHubs.map((hub) => {
              const pt = projection(hub.coordinates);
              if (!pt) return null;
              const isSelected = hub.id === selectedHubId;
              const isOrigin = Boolean(hub.isOrigin);
              const [ox, oy] = labelOffsets[hub.id] ?? [0, -18];

              const pillWidth = Math.max(60, hub.mapLabel.length * 5.7 + 18);

              // Distinct color coding:
              // Origin = Gold (#B8860B), Selected = Terracotta (#9E4733) + White Ring, Other = Alabaster
              const fillDot = isSelected
                ? "#9E4733"
                : isOrigin
                  ? "#C59B27"
                  : "#FDFBF7";
              const strokeDot = isSelected ? "#FFFFFF" : "#132038";

              return (
                <g
                  key={hub.id}
                  transform={`translate(${pt[0]}, ${pt[1]}) scale(${invScale})`}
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
                  {/* Leader line if label is offset noticeably */}
                  {(Math.abs(ox) > 18 || Math.abs(oy) > 18) && (
                    <line
                      x1="0"
                      y1="0"
                      x2={ox * 0.7}
                      y2={oy * 0.7}
                      stroke={isSelected ? "#E3775C" : "#C59B27"}
                      strokeOpacity="0.45"
                      strokeWidth="0.9"
                    />
                  )}

                  {(isSelected || isOrigin) && (
                    <circle
                      r={isSelected ? 14 : 11}
                      fill={isSelected ? "#9E4733" : "#C59B27"}
                      fillOpacity="0.28"
                      className="animate-pulse"
                    />
                  )}

                  <circle
                    r={isSelected ? 7.5 : isOrigin ? 7 : 5.5}
                    fill={fillDot}
                    stroke={strokeDot}
                    strokeWidth={isSelected ? 2.4 : 1.8}
                  />

                  {/* Dynamic-width Label Pill (Zero Truncation) */}
                  <g transform={`translate(${ox}, ${oy})`}>
                    <rect
                      x={-pillWidth / 2}
                      y="-9.5"
                      width={pillWidth}
                      height="18"
                      rx="9"
                      fill={
                        isSelected
                          ? "#9E4733"
                          : isOrigin
                            ? "#B8860B"
                            : "#132038"
                      }
                      fillOpacity="0.94"
                      stroke={
                        isSelected
                          ? "#FFFFFF"
                          : isOrigin
                            ? "#FDFBF7"
                            : "#C59B27"
                      }
                      strokeOpacity={isSelected || isOrigin ? 0.9 : 0.45}
                      strokeWidth={isSelected ? 1.1 : 0.8}
                    />
                    <text
                      textAnchor="middle"
                      y="3"
                      fill="#FDFBF7"
                      fontSize="8.8"
                      fontWeight="700"
                    >
                      {hub.mapLabel}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        </g>
      </svg>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-alabaster/10 bg-indigo-ink px-4 py-2.5 text-xs text-alabaster/80">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brass-bright" />
            Gujarat Heartland Origin
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-terracotta ring-2 ring-alabaster" />
            Selected Hub
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-alabaster" />
            Diaspora Hub
          </span>
        </div>
        <span className="text-[11px] text-brass-bright">
          Scroll to zoom · Drag to pan · {visibleHubs.length} hubs active
        </span>
      </div>
    </div>
  );
}
