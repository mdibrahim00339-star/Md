/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MediaType = 'video' | 'audio' | 'image' | 'text' | 'transition';

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  type: MediaType;
  duration: number; // in seconds
  thumbnail?: string;
  metadata?: {
    width?: number;
    height?: number;
    size?: number;
  };
}

export interface VideoClip {
  id: string;
  assetId: string;
  name: string;
  type: MediaType;
  startTime: number; // position on timeline
  duration: number; // duration of the clip on timeline
  sourceStart: number; // start within the source asset
  sourceDuration: number; // duration within the source asset
  layer: number;
  properties: {
    volume: number;
    opacity: number;
    position: { x: number; y: number };
    scale: number;
    rotation: number;
    text?: string;
    fontSize?: number;
    color?: string;
    transitionType?: 'fade' | 'slide' | 'zoom';
    speed: number;
    isChromaKeyEnabled?: boolean;
    chromaKeyColor?: string;
    filter?: 'none' | 'grayscale' | 'sepia' | 'blur' | 'brightness' | 'invert';
    isBackgroundRemoved?: boolean;
  };
}

export interface Track {
  id: string;
  name: string;
  type: 'video' | 'audio';
  isLocked: boolean;
  isHidden: boolean;
  clips: VideoClip[];
}

export interface Project {
  id: string;
  name: string;
  width: number;
  height: number;
  fps: number;
  duration: number;
  tracks: Track[];
}
