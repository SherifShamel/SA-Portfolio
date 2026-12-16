export interface FloatingIcon {
  src: string;
  size: number; // px
  left: number; // % from left
  duration: number; // seconds
  delay: number; // seconds (negative = already mid-flight on load)
  drift: number; // horizontal drift in px
  rotate: number; // degrees
  opacity: number;
}
