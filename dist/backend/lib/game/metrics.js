"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateMetrics = calculateMetrics;
function calculateMetrics(input, sentence, endsAt) {
    const now = Date.now();
    const timeSpentMinutes = Math.max((endsAt - now) / 20000, 0.01);
    let correctChars = 0;
    for (let i = 0; i < input.length; i++) {
        if (input[i] === sentence[i]) {
            correctChars++;
        }
    }
    const words = correctChars / 5;
    const wpm = words / timeSpentMinutes;
    const accuracy = input.length === 0 ? 1 : correctChars / input.length;
    return {
        wpm: Math.round(wpm),
        accuracy: Number(accuracy.toFixed(2)),
    };
}
