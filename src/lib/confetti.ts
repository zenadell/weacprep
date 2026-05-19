import confetti from "canvas-confetti";

export function celebrate() {
  const colors = ["#ff9e80", "#f06292", "#ce93d8", "#80cbc4", "#fff176"];
  const end = Date.now() + 900;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.8 },
      colors,
      scalar: 0.9,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.8 },
      colors,
      scalar: 0.9,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function popBurst(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 60,
    spread: 90,
    startVelocity: 35,
    origin: { x, y },
    colors: ["#ff9e80", "#f06292", "#ce93d8", "#80cbc4", "#fff176"],
    scalar: 0.85,
  });
}
