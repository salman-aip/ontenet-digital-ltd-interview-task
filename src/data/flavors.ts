export interface Flavor {
  id: string;
  name: string;
  intensity: string;
  price: string;
  /** Main lightning / glow colour */
  accent: string;
  /** Real can artwork in /public/images */
  image: string;
  /** Silver silhouette outline artwork (same box as the can) */
  outline: string;
  imageWidth: number;
  imageHeight: number;
  /** Can-body width as % of the PNG box (rest is transparent shadow trail) */
  bodyWidth: number;
  /** Can-body bottom edge as % of the PNG box height */
  bodyBottom: number;
}

export const flavors: Flavor[] = [
  { id: "orange", name: "NITRO ORANGE", intensity: "High intensity", price: "10.58 $", accent: "#ff9a00", image: "/images/nitro-orange.png", outline: "/images/nitro-orange-outline.png", imageWidth: 235, imageHeight: 578, bodyWidth: 75, bodyBottom: 87 },
  { id: "red", name: "NITRO RED", intensity: "High intensity", price: "11.00 $", accent: "#ff1e3c", image: "/images/nitro-red.png", outline: "/images/nitro-red-outline.png", imageWidth: 278, imageHeight: 683, bodyWidth: 75, bodyBottom: 87 },
  { id: "green", name: "NITRO GREEN", intensity: "High intensity", price: "12.00 $", accent: "#a6ff00", image: "/images/nitro-green.png", outline: "/images/nitro-green-outline.png", imageWidth: 327, imageHeight: 823, bodyWidth: 78, bodyBottom: 94 },
  { id: "sky", name: "NITRO SKY", intensity: "High intensity", price: "11.00 $", accent: "#00c2ff", image: "/images/nitro-sky.png", outline: "/images/nitro-sky-outline.png", imageWidth: 278, imageHeight: 683, bodyWidth: 75, bodyBottom: 87 },
  { id: "blue", name: "NITRO BLUE", intensity: "High intensity", price: "10.58 $", accent: "#5a4bff", image: "/images/nitro-blue.png", outline: "/images/nitro-blue-outline.png", imageWidth: 235, imageHeight: 578, bodyWidth: 75, bodyBottom: 87 },
];
