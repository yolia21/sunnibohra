"use client";

import React from "react";
import { HeritageArtifact } from "@/data/artifacts";
import { ArchivalPhoto } from "@/components/ArchivalPhoto";

interface ArchivalPlateProps {
  artifact: HeritageArtifact;
  className?: string;
  showCaptionBar?: boolean;
}

export function ArchivalPlate({
  artifact,
  className = "aspect-[16/10]",
  showCaptionBar = true,
}: ArchivalPlateProps) {
  const src = artifact.imageDataUrl ?? artifact.photoUrl;
  const credit = artifact.imageDataUrl
    ? `Community Submission · ${artifact.submittedBy ?? "Family Archive"}`
    : artifact.photoCredit ?? "Wikimedia Commons";
  const license = artifact.imageDataUrl
    ? "Community Archive"
    : artifact.photoLicense ?? "Public Domain / CC";

  return (
    <ArchivalPhoto
      src={src}
      alt={artifact.title}
      caption={`Source: ${credit}`}
      credit={credit}
      license={license}
      monogram={artifact.accessionNumber.slice(-3)}
      subtitle={`${artifact.dateDisplay} · ${artifact.provenanceVillage}`}
      aspectClass={className}
      showCaptionBar={showCaptionBar}
    />
  );
}
