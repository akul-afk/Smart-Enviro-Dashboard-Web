'use client';

import React, { useEffect, useRef } from 'react';

export const ForestFloorBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let animationFrameId;

    // Track mouse/touch position and interaction radius
    let pointer = { x: -1000, y: -1000, radius: 40, radiusSq: 1600 };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
      }
    };

    const handlePointerReset = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('mouseout', handlePointerReset);
    window.addEventListener('touchend', handlePointerReset);

    // --- LEAF CACHING ---
    const CACHE_SIZE = 40;
    let leafCaches = [];

    const preRenderLeaves = () => {
      leafCaches = [];
      for (let i = 0; i < CACHE_SIZE; i++) {
        const c = document.createElement('canvas');
        const cctx = c.getContext('2d');
        
        const length = 12 + Math.random() * 18;
        const leafWidth = 4 + Math.random() * 6;
        
        c.width = length + 10;
        c.height = leafWidth * 2 + 10;

        // Theme colors: Neon Green (140) to Cyan (180) - Dimmed
        let hue = 140 + Math.random() * 40; 
        let sat = 50 + Math.random() * 20;
        let light = 25 + Math.random() * 15;
        
        const cx = c.width / 2;
        const cy = c.height / 2;
        const halfLen = length / 2;

        cctx.translate(cx, cy);
        
        // Draw a sharper, "tech" leaf shape
        cctx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
        cctx.beginPath();
        cctx.moveTo(-halfLen, 0); 
        cctx.lineTo(0, leafWidth); 
        cctx.lineTo(halfLen, 0); 
        cctx.lineTo(0, -leafWidth); 
        cctx.closePath();
        cctx.fill();

        // Add a "wireframe" or glow edge - Dimmed
        cctx.strokeStyle = `hsl(${hue}, ${sat}%, 30%)`;
        cctx.lineWidth = 1;
        cctx.stroke();

        // Add a central "vein" that looks like a circuit line - Dimmed
        cctx.beginPath();
        cctx.moveTo(-halfLen, 0);
        cctx.lineTo(halfLen * 0.6, 0);
        cctx.stroke();

        leafCaches.push({
          img: c,
          width: c.width,
          height: c.height
        });
      }
    };

    class Leaf {
      constructor(x, y) {
        this.x = x; 
        this.y = y; 
        this.vx = 0; 
        this.vy = 0; 
        
        this.cache = leafCaches[Math.floor(Math.random() * leafCaches.length)];
        this.rotation = (Math.random() * Math.PI * 2); 
        this.vRot = 0; 
        
        this.friction = 0.85 + Math.random() * 0.08; 
        this.mass = 0.8 + Math.random() * 0.4;
      }

      update() {
        let dx = this.x - pointer.x;
        let dy = this.y - pointer.y;
        let distSq = dx * dx + dy * dy;

        if (distSq < pointer.radiusSq) {
          let distance = Math.sqrt(distSq);
          let force = (pointer.radius - distance) / pointer.radius;
          
          let angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.5;
          let pushStrength = (force * 12) / this.mass; 
          
          this.vx += Math.cos(angle) * pushStrength;
          this.vy += Math.sin(angle) * pushStrength;
          this.vRot += (Math.random() - 0.5) * force * 0.4;
        }

        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vRot *= this.friction;

        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.vRot;
        
        let margin = 50;
        if (this.x < -margin) this.x = width + margin;
        if (this.x > width + margin) this.x = -margin;
        if (this.y < -margin) this.y = height + margin;
        if (this.y > height + margin) this.y = -margin;
      }

      draw() {
        ctx.setTransform(
          Math.cos(this.rotation), Math.sin(this.rotation), 
          -Math.sin(this.rotation), Math.cos(this.rotation), 
          this.x, this.y
        );
        ctx.drawImage(this.cache.img, -this.cache.width / 2, -this.cache.height / 2);
      }
    }

    let leavesArray = [];
    
    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      if (leafCaches.length === 0) {
        preRenderLeaves();
      }
      
      leavesArray = [];
      let spacing = 18; 
      for (let x = -spacing; x < width + spacing; x += spacing) {
        for (let y = -spacing; y < height + spacing; y += spacing) {
          let offsetX = (Math.random() - 0.5) * spacing * 1.8;
          let offsetY = (Math.random() - 0.5) * spacing * 1.8;
          leavesArray.push(new Leaf(x + offsetX, y + offsetY));
        }
      }
    };

    const animate = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, width, height);
      
      leavesArray.forEach(leaf => {
        leaf.update();
        leaf.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseout', handlePointerReset);
      window.removeEventListener('touchend', handlePointerReset);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        background: 'transparent'
      }}
    />
  );
};
