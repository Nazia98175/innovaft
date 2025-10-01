export {};

declare global {
  interface ProgressbarProps {
    number: number;
    color: string;
    totalSteps?: number;
  }
}
