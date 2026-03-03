import { calculateMetrics } from "../lib/game/metrics";

describe("calculateMetrics", () => {
  const sentence = "hello world";
  const now = Date.now();
  const roundEnd = now + 60000; // 1 minuta

  it("should calculate 100% accuracy for perfect typing", () => {
    const typed = "hello world";
    const result = calculateMetrics(typed, sentence, roundEnd);
    expect(result.accuracy).toBe(1);
    expect(result.wpm).toBeGreaterThan(0);
  });

  it("should calculate lower accuracy for mistakes", () => {
    const typed = "hxllo worlt";
    const result = calculateMetrics(typed, sentence, roundEnd);
    expect(result.accuracy).toBeLessThan(1);
  });

  it("should handle empty input", () => {
    const typed = "";
    const result = calculateMetrics(typed, sentence, roundEnd);
    expect(result.accuracy).toBe(1);
    expect(result.wpm).toBe(0);
  });
});
