/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  color: string;
  opacity: number;
  wobbleSpeed: number;
  wobbleRange: number;
}

export type SceneId = "hero" | "opening" | "tunnel" | "pour" | "landscape" | "reveal";

export interface SceneConfig {
  id: SceneId;
  title: string;
  subheading: string;
  startProgress: number;
  endProgress: number;
}

export interface Flavor {
  id: string;
  name: string;
  color: string;
  secColor: string;
  accentColor: string;
  tagline: string;
  description: string;
  ingredients: string[];
}
