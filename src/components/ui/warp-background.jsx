import React, { useEffect, useRef } from "react";

const WarpBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    // Elegant gradient flow effect
    let t = 0;
    const animate = () => {
      t += 0.002;

      // Smooth, layered gradient background
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, `hsl(220, 35%, 8%)`);
      gradient.addColorStop(0.5, `hsl(${220 + Math.sin(t) * 20}, 40%, 10%)`);
      gradient.addColorStop(1, `hsl(${220 + Math.cos(t) * 20}, 30%, 7%)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle ambient light shimmer
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.sin(t * 2) * 80 + 150;

      const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      glow.addColorStop(0, "rgba(255, 255, 255, 0.03)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        background: "radial-gradient(circle at center, #0B0B0B 10%, #000000 100%)",
      }}
    />
  );
};

export default WarpBackground;
