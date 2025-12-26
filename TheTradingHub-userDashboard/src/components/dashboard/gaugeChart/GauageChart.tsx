"use client";

import { useEffect, useRef } from "react";

interface GaugeChartProps {
  value: number; // buy probability (0–100)
  sell?: number; // optional, sell probability (0–100)
}

export function GaugeChart({ value, sell = 100 - value }: GaugeChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height - 60; // move up slightly for more visible area
    const radius = Math.min(width, height) / 2 - 12;

    ctx.clearRect(0, 0, width, height);

    const startAngle = Math.PI;
    const endAngle = 2 * Math.PI;

    const drawSegment = (
      start: number,
      end: number,
      color: string,
      lineWidthStart: number,
      lineWidthEnd: number
    ) => {
      const steps = 30;
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const angle1 = start + (end - start) * t;
        const angle2 = start + (end - start) * (t + 1 / steps);
        const widthNow = lineWidthStart + (lineWidthEnd - lineWidthStart) * t;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, angle1, angle2, false);
        ctx.lineWidth = widthNow;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
    };

    // Thicker, more pronounced arcs
    drawSegment(startAngle, startAngle + (Math.PI * 35) / 180, "#e51943", 16, 26); // Red
    drawSegment(startAngle + (Math.PI * 35) / 180, startAngle + (Math.PI * 90) / 180, "#ffce1a", 26, 34); // Orange
    drawSegment(startAngle + (Math.PI * 90) / 180, startAngle + (Math.PI * 145) / 180, "#92dc3a", 34, 42); // Yellow
    drawSegment(startAngle + (Math.PI * 145) / 180, endAngle, "#08ab43", 42, 50); // Green

    // Text labels
    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Poppins, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`Sell ${sell}%`, centerX - radius - 25, centerY - 10);
    ctx.textAlign = "left";
    ctx.fillText(`Buy ${value}%`, centerX + radius + 25, centerY - 50);

    // Needle
    const needleAngle = startAngle + (Math.PI * value) / 100;
    const needleLength = radius - 20;
    const needleEndX = centerX + needleLength * Math.cos(needleAngle);
    const needleEndY = centerY + needleLength * Math.sin(needleAngle);

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(needleEndX, needleEndY);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 14, 0, 2 * Math.PI);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }, [value, sell]);

  return (
    <div className="relative flex justify-center w-full">
      <canvas
        ref={canvasRef}
        width={450}
        height={250}
        className="
          max-w-full h-auto
          sm:w-[480px] sm:h-[260px]
          xl:w-[520px] xl:h-[280px]
          2xl:w-[560px] 2xl:h-[300px]
          3xl:w-[600px] 3xl:h-[320px]
        "
      />
    </div>
  );
}
