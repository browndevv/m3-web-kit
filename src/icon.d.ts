import { LitElement } from "lit";
export class M3Icon extends LitElement {
  name: string;
  filled: boolean;
  weight: number;
  grade: number;
  size?: number;
  opticalSize: number;
  label: string;
  flipRtl: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "m3-icon": M3Icon;
  }
}
