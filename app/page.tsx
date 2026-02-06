"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';

export default function RomanticPage() {
  const [noButtonPos, setNoButtonPos] = useState({ top: '0', left: '0' });
  const [isAccepted, setIsAccepted] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 1. Particle System (Glitter)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrame: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number; y: number; size: number; speedX: number; speedY: number; color: string; opacity: number;
      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.color = `hsla(${Math.random() * 20 + 330}, 100%, 75%, `; 
        this.opacity = 1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.015;
      }
      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const handleMove = (e: any) => {
      const x = e.clientX || (e.touches && e.touches[0].clientX);
      const y = e.clientY || (e.touches && e.touches[0].clientY);
      for (let i = 0; i < 4; i++) {
        particles.push(new Particle(x, y));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].opacity <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const moveButton = useCallback(() => {
    // Buttons are symmetric 160px width
    const btnWidth = 160; 
    const btnHeight = 60;
    const padding = 120;
    const x = Math.max(padding, Math.random() * (window.innerWidth - btnWidth - padding));
    const y = Math.max(padding, Math.random() * (window.innerHeight - btnHeight - padding));
    setNoButtonPos({ top: `${y}px`, left: `${x}px` });
    setHasMoved(true);
  }, []);

  const handleNoClick = () => {
    setNoCount((prev) => prev + 1);
    if (noCount < 3) {
      moveButton();
    }
  };

  const handleYes = () => {
    setIsAccepted(true);
    confetti({ particleCount: 150, spread: 70, colors: ['#ff4d6d', '#ffffff'] });
  };

  if (isAccepted) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-center p-4">
        <h1 className="text-3xl md:text-5xl font-bold text-[#ff4d6d] drop-shadow-[0_0_20px_rgba(255,77,109,0.8)]">
          You had no choice❤️😏!!!
        </h1>
        <p className="mt-4 text-xl text-pink-200/50 italic font-light">
          Mmuahhh😚😚
        </p>
      </main>
    );
  }

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-[#050505] overflow-hidden p-6 font-sans">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
      
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
        style={{ background: 'radial-gradient(circle at center, #5e1129 0%, transparent 85%)' }} 
      />

      <div className="z-10 text-center max-w-xl w-full select-none">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-14 tracking-tight leading-tight">
          Will You Be My <br/>
          <span className="text-[#ff4d6d] drop-shadow-[0_0_15px_rgba(255,77,109,0.4)]">Valentine? 🌹</span>
        </h1>

        <div className="flex flex-row gap-6 items-center justify-center min-h-[160px]">
          <button
            onClick={handleYes}
            style={{ 
                transform: `scale(${1 + noCount * 0.12})`,
                width: '160px'
            }}
            className="bg-[#ff4d6d] hover:bg-[#ff1a53] text-white font-semibold py-4 rounded-full text-xl shadow-[0_0_30px_rgba(255,77,109,0.3)] transition-all active:scale-95 z-30"
          >
            Yes
          </button>

          <button
            onClick={handleNoClick}
            style={hasMoved && noCount < 4 ? { 
              position: 'fixed', 
              top: noButtonPos.top, 
              left: noButtonPos.left,
              width: '160px',
              transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)' 
            } : { 
              position: 'relative',
              width: '160px'
            }}
            className="bg-white/5 border border-white/10 text-white/30 hover:bg-white/10 font-semibold py-4 rounded-full text-xl transition-all z-30"
          >
            No
          </button>
        </div>

        <div className="h-16 mt-12 flex items-center justify-center text-center">
          {noCount > 0 && noCount < 4 && (
            <p className="text-[#ff4d6d] font-medium text-xl animate-pulse">
              yeyeyye really!!🥺
            </p>
          )}
          {noCount >= 4 && (
            <p className="text-[#ff4d6d] font-bold text-xl drop-shadow-[0_0_10px_rgba(255,77,109,0.5)]">
              You are getting handcuffed 😋😋
            </p>
          )}
        </div>
      </div>
    </main>
  );
}