import type { images } from "../../drizzle/schema";
import type { People } from "./People";
import type { PrintJob } from "./Prints";

export type ImportedImageData = {
  file: File;
  category: number;
  fileName: string;
  number: number;
  imageUrl: string;
  thumbnailUrl: string;
  width?: number;
  height?: number;
  cameraName?: string;
  cameraModel?: string;
  lensModel?: string;
  focalLength?: number;
  focalLengthMax?: number;
  iso?: number;
  exposureTime?: number;
  aperture?: number;
  shotFocalLength?: number;
  flash: boolean;
  dateTimeOriginal?: Date;
  newDate?: Date;
  unresolvedPeople: string[];
  people: People[];
  printJobs: PrintJob[];
  keywords: string[];
  newKeywords: string[];
  photographer: string;
  copyright: string;
};

export type ImageRecord = typeof images.$inferSelect;
