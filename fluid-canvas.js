/* ==========================================================================
   ANTI-GRAVITY FLUID DYNAMIC PARTICLE CANVAS ENGINE
   Obsidian Backdrop | Electric Cyan & Neon Violet Fluid Dynamics
   ========================================================================== */

class AntiGravityFluidEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    
    // Mobile screen optimization
    const isMobile = window.innerWidth < 768;
    this.numParticles = isMobile ? 18 : 55;
    this.mouse = { x: null, y: null, radius: isMobile ? 120 : 220, active: false };
    
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
    });

    this.createParticles();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.numParticles; i++) {
      const isCyan = Math.random() > 0.45;
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 3.5 + 1.5,
        baseRadius: Math.random() * 3.5 + 1.5,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        color: isCyan ? '#00F0FF' : '#7B2CBF',
        glowColor: isCyan ? 'rgba(0, 240, 255, 0.6)' : 'rgba(123, 44, 191, 0.6)',
        alpha: Math.random() * 0.7 + 0.3,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulse: Math.random() * Math.PI
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    const isMobile = window.innerWidth < 768;

    // Draw subtle connecting anti-gravity fluid lines
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const p1 = this.particles[i];
        const p2 = this.particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 140) {
          const alpha = (1 - dist / 140) * 0.18;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          
          if (isMobile) {
            // Mobile optimization: Use simple solid stroke instead of creating linear gradients
            this.ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.5})`;
          } else {
            const strokeGradient = this.ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            strokeGradient.addColorStop(0, p1.glowColor.replace('0.6', `${alpha}`));
            strokeGradient.addColorStop(1, p2.glowColor.replace('0.6', `${alpha}`));
            this.ctx.strokeStyle = strokeGradient;
          }
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      }
    }

    // Update and draw particles
    this.particles.forEach((p) => {
      // Pulse animation
      p.pulse += p.pulseSpeed;
      const currentRadius = p.baseRadius + Math.sin(p.pulse) * 0.8;

      // Mouse attraction / repulsion force (Anti-gravity fluid response)
      if (this.mouse.active && this.mouse.x !== null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.mouse.radius) {
          const force = (1 - dist / this.mouse.radius) * 1.5;
          const angle = Math.atan2(dy, dx);
          // Swirling anti-gravity fluid vector
          p.vx += Math.cos(angle + Math.PI / 2) * force * 0.15 - Math.cos(angle) * force * 0.05;
          p.vy += Math.sin(angle + Math.PI / 2) * force * 0.15 - Math.sin(angle) * force * 0.05;
        }
      }

      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Friction / damping
      p.vx *= 0.985;
      p.vy *= 0.985;

      // Screen wrap-around zero gravity bounds
      if (p.x < -20) p.x = this.width + 20;
      if (p.x > this.width + 20) p.x = -20;
      if (p.y < -20) p.y = this.height + 20;
      if (p.y > this.height + 20) p.y = -20;

      // Draw particle with volumetric glow
      this.ctx.save();
      if (!isMobile) {
        // Disable shadowBlur on mobile for massive rendering performance boost
        this.ctx.shadowBlur = 15;
        this.ctx.shadowColor = p.color;
      }
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    });

    requestAnimationFrame(() => this.animate());
  }
}

// Auto-start engine after window loads to prevent CPU blocking during rendering
window.addEventListener('load', () => {
  setTimeout(() => {
    new AntiGravityFluidEngine('fluid-canvas');
  }, 100);
});
