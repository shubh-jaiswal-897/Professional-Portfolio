/* ==========================================================================
   3D TECH STACK ORBIT SPHERE CANVAS ENGINE
   11 Frosted Glass Spheres Orbiting Central Full-Stack Core
   ========================================================================== */

export const TECH_NODES = [
  { name: 'Python', icon: 'fa-brands fa-python', color: '#00F0FF', desc: 'Core backend engineering, data processing, REST APIs, & Django views.', level: '92%' },
  { name: 'Django', icon: 'fa-solid fa-server', color: '#7B2CBF', desc: 'Full-stack framework, ORM models, auth system, templates & DRF.', level: '90%' },
  { name: 'React JS', icon: 'fa-brands fa-react', color: '#00F0FF', desc: 'Component architecture, state hooks, reactive web interfaces.', level: '85%' },
  { name: 'Node JS', icon: 'fa-brands fa-node-js', color: '#06D6A0', desc: 'Asynchronous JavaScript runtime, server scripts & npm ecosystem.', level: '80%' },
  { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', color: '#00F0FF', desc: 'Utility-first responsive styling & glassmorphism components.', level: '88%' },
  { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#7B2CBF', desc: 'Grid layouts, UI components, responsive web structures.', level: '90%' },
  { name: 'MySQL', icon: 'fa-solid fa-database', color: '#00F0FF', desc: 'Relational database schema architecture, SQL queries & indexing.', level: '85%' },
  { name: 'SQLite3', icon: 'fa-solid fa-database', color: '#7B2CBF', desc: 'Embedded relational DB engine for Django POS & web applications.', level: '92%' },
  { name: 'MongoDB', icon: 'fa-solid fa-leaf', color: '#06D6A0', desc: 'NoSQL document database, BSON collections & aggregation.', level: '78%' },
  { name: 'C', icon: 'fa-solid fa-code', color: '#00F0FF', desc: 'Low-level programming, memory allocation, pointers & algorithms.', level: '84%' },
  { name: 'Java', icon: 'fa-brands fa-java', color: '#7B2CBF', desc: 'Object-Oriented programming, data structures, & backend logic.', level: '82%' }
];

class TechOrbitEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.angleX = 0.005;
    this.angleY = 0.008;
    this.speedMultiplier = 1.0;
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this.hoveredNode = null;
    this.isVisible = true; // Visibility flag for optimization

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Setup intersection observer to pause rendering when out of viewport
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isVisible = entry.isIntersecting;
        });
      }, { threshold: 0.05 });
      this.observer.observe(this.canvas);
    }

    // Generate 3D spherical positions (Fibonacci sphere distribution)
    const count = TECH_NODES.length;
    const radius = 170;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      this.nodes.push({
        ...TECH_NODES[i],
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        projX: 0,
        projY: 0,
        projScale: 1
      });
    }

    this.bindEvents();
    this.animate();
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.width = this.canvas.width = parent.clientWidth;
    this.height = this.canvas.height = parent.clientHeight;
    this.cx = this.width / 2;
    this.cy = this.height / 2;
  }

  bindEvents() {
    const canvas = this.canvas;

    canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
      if (this.isDragging) {
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        this.angleY = dx * 0.0003;
        this.angleX = dy * 0.0003;
        this.lastMouse = { x: e.clientX, y: e.clientY };
      }

      // Hit detection for tooltip
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      let found = null;
      for (const node of this.nodes) {
        const dist = Math.hypot(node.projX - mx, node.projY - my);
        if (dist < 28 * node.projScale) {
          found = node;
          break;
        }
      }

      this.hoveredNode = found;
      this.updateTooltip(found);
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    // Speed slider listener
    const speedSlider = document.getElementById('orbit-speed');
    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        this.speedMultiplier = parseFloat(e.target.value);
      });
    }

    // Reset perspective button
    const resetBtn = document.getElementById('reset-orbit-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.angleX = 0.005;
        this.angleY = 0.008;
        if (speedSlider) speedSlider.value = 1.0;
        this.speedMultiplier = 1.0;
      });
    }
  }

  updateTooltip(node) {
    const tooltip = document.getElementById('orbit-tooltip');
    if (!tooltip) return;

    if (!node) {
      tooltip.classList.add('hidden');
      return;
    }

    tooltip.classList.remove('hidden');
    document.getElementById('tooltip-title').textContent = node.name;
    document.getElementById('tooltip-desc').textContent = node.desc;
    document.getElementById('tooltip-fill').style.width = node.level;

    const iconElem = document.getElementById('tooltip-icon');
    if (iconElem) {
      iconElem.className = `tech-tooltip-icon ${node.icon}`;
      iconElem.style.color = node.color;
    }
  }

  rotate3D(ax, ay) {
    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);

    for (const node of this.nodes) {
      // Rotate around Y axis
      let x1 = node.x * cosY - node.z * sinY;
      let z1 = node.z * cosY + node.x * sinY;

      // Rotate around X axis
      let y1 = node.y * cosX - z1 * sinX;
      let z2 = z1 * cosX + node.y * sinX;

      node.x = x1;
      node.y = y1;
      node.z = z2;

      // 3D Perspective projection
      const focalLength = 320;
      const scale = focalLength / (focalLength + node.z + 180);
      node.projScale = scale;
      node.projX = this.cx + node.x * scale;
      node.projY = this.cy + node.y * scale;
    }
  }

  animate() {
    if (!this.isVisible) {
      requestAnimationFrame(() => this.animate());
      return;
    }

    this.ctx.clearRect(0, 0, this.width, this.height);

    // Apply rotation
    if (!this.isDragging) {
      this.rotate3D(this.angleX * this.speedMultiplier, this.angleY * this.speedMultiplier);
    } else {
      this.rotate3D(this.angleX, this.angleY);
    }

    // Sort nodes by Z depth for realistic 3D rendering
    this.nodes.sort((a, b) => b.z - a.z);

    // Draw Central Core
    this.drawCentralCore();

    // Draw Orbiting Nodes
    for (const node of this.nodes) {
      this.drawNode(node);
    }

    requestAnimationFrame(() => this.animate());
  }

  drawCentralCore() {
    const pulse = Math.sin(Date.now() * 0.003) * 5;
    const coreRadius = 38 + pulse;

    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(this.cx, this.cy, coreRadius, 0, Math.PI * 2);
    const gradient = this.ctx.createRadialGradient(this.cx, this.cy, 5, this.cx, this.cy, coreRadius);
    gradient.addColorStop(0, '#FFFFFF');
    gradient.addColorStop(0.5, '#00F0FF');
    gradient.addColorStop(1, 'rgba(123, 44, 191, 0.2)');
    this.ctx.fillStyle = gradient;
    this.ctx.shadowBlur = 25;
    this.ctx.shadowColor = '#00F0FF';
    this.ctx.fill();

    // Core Label Text
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.font = '600 11px "Space Grotesk"';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('FULL-STACK', this.cx, this.cy - 2);
    this.ctx.fillText('CORE', this.cx, this.cy + 10);
    this.ctx.restore();
  }

  drawNode(node) {
    const isHovered = this.hoveredNode === node;
    const r = (isHovered ? 32 : 24) * node.projScale;
    const alpha = Math.max(0.35, Math.min(1, node.projScale));

    this.ctx.save();
    this.ctx.globalAlpha = alpha;

    // Draw connecting laser line to core
    this.ctx.beginPath();
    this.ctx.moveTo(this.cx, this.cy);
    this.ctx.lineTo(node.projX, node.projY);
    this.ctx.strokeStyle = node.color === '#00F0FF' ? 'rgba(0, 240, 255, 0.12)' : 'rgba(123, 44, 191, 0.12)';
    this.ctx.lineWidth = 1;
    this.ctx.stroke();

    // Draw 3D Frosted Glass Sphere
    this.ctx.beginPath();
    this.ctx.arc(node.projX, node.projY, r, 0, Math.PI * 2);
    
    // Sphere background
    this.ctx.fillStyle = isHovered ? 'rgba(255, 255, 255, 0.25)' : 'rgba(15, 22, 36, 0.85)';
    this.ctx.shadowBlur = isHovered ? 25 : 12;
    this.ctx.shadowColor = node.color;
    this.ctx.fill();

    // Sphere border highlight
    this.ctx.lineWidth = isHovered ? 2.5 : 1.2;
    this.ctx.strokeStyle = node.color;
    this.ctx.stroke();

    // Text Label inside sphere
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.font = `${isHovered ? '700' : '600'} ${Math.max(9, Math.round(11 * node.projScale))}px "Outfit"`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(node.name, node.projX, node.projY);

    this.ctx.restore();
  }
}

// Auto-initialize when canvas exists, deferred to window load to optimize rendering speed
window.addEventListener('load', () => {
  setTimeout(() => {
    new TechOrbitEngine('orbit-canvas');
  }, 150);
});
