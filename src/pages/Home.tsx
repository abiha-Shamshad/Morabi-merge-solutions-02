import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Smartphone, Globe, Zap, ChevronDown } from 'lucide-react';
import { useTheme } from '../store/ThemeContext';

const stats = [
  { value: '50+', label: 'Projects Delivered', icon: '🚀' },
  { value: '30+', label: 'Happy Clients', icon: '😊' },
  { value: '3+', label: 'Years Experience', icon: '⚡' },
  { value: '99%', label: 'Client Satisfaction', icon: '🌟' },
];

const techStack = ['React', 'Node.js', 'Flutter', 'Python', 'AWS', 'MongoDB', 'TypeScript', 'GraphQL'];

const TYPING_STRINGS = [
  'Digital Products',
  'Mobile Experiences',
  'Enterprise Systems',
  'Web Platforms',
  'Custom Software',
];

/* ─── Typing Hook ─── */
function useTyping(strings: string[], speed = 80, pause = 1800) {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const target = strings[idx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(target.slice(0, text.length + 1));
        if (text.length + 1 === target.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setText(target.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIdx(i => (i + 1) % strings.length);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, idx, strings, speed, pause]);
  return text;
}

/* ─── Animated Sky Background ─── */
const SkyBackground = ({ isDark }: { isDark: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(isDark ? 0 : Math.PI);

  useEffect(() => {
    // When mode changes, animate sun position
    const target = isDark ? 0 : Math.PI;
    const step = () => {
      const diff = target - timeRef.current;
      if (Math.abs(diff) > 0.02) {
        timeRef.current += diff * 0.05;
      } else {
        timeRef.current = target;
      }
    };

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    // Stars data (fixed positions)
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.7,
      r: Math.random() * 1.5 + 0.3,
      t: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.02 + 0.01,
    }));

    // Clouds
    const clouds = Array.from({ length: 5 }, (_, i) => ({
      x: i * 0.2 + Math.random() * 0.1,
      y: 0.1 + Math.random() * 0.25,
      w: 80 + Math.random() * 100,
      h: 25 + Math.random() * 20,
      speed: 0.00005 + Math.random() * 0.00005,
    }));

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      step();
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const t = timeRef.current; // 0 = night, PI = noon

      // Normalized day progress (0 = night, 1 = full day)
      const day = (Math.sin(t - Math.PI / 2) + 1) / 2;

      // Sky gradient colors
      const nightTop = [2, 8, 30];
      const sunriseTop = [15, 30, 80];
      const dayTop = [135, 206, 250];
      const nightBot = [5, 5, 20];
      const sunriseBot = [255, 120, 50];
      const dayBot = [200, 235, 255];

      const lerp = (a: number[], b: number[], f: number) =>
        a.map((v, i) => Math.round(v + (b[i] - v) * f));

      let topCol, botCol;
      if (day < 0.3) {
        // night → sunrise
        const f = day / 0.3;
        topCol = lerp(nightTop, sunriseTop, f);
        botCol = lerp(nightBot, sunriseBot, f);
      } else {
        // sunrise → day
        const f = (day - 0.3) / 0.7;
        topCol = lerp(sunriseTop, dayTop, f);
        botCol = lerp(sunriseBot, dayBot, f);
      }

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, `rgb(${topCol})`);
      grad.addColorStop(1, `rgb(${botCol})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stars (visible only at night)
      const starAlpha = Math.max(0, 1 - day * 3);
      stars.forEach(s => {
        s.t += s.sp;
        const twinkle = (Math.sin(s.t) + 1) / 2 * 0.8 + 0.2;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${starAlpha * twinkle})`;
        ctx.fill();
      });

      // Sun / Moon
      // sun position
      const sunX = w / 2 + Math.cos(t) * w * 0.35;
      const sunY = h * 0.65 - Math.sin(t) * h * 0.55;

      if (day > 0.05) {
        // Sun
        const sunAlpha = Math.min(1, day * 2);
        // Glow
        const g = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 80);
        g.addColorStop(0, `rgba(255,230,80,${sunAlpha * 0.8})`);
        g.addColorStop(0.3, `rgba(255,180,30,${sunAlpha * 0.4})`);
        g.addColorStop(1, 'rgba(255,120,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 80, 0, Math.PI * 2);
        ctx.fill();
        // Sun core
        ctx.beginPath();
        ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,245,100,${sunAlpha})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sunX, sunY, 16, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,220,${sunAlpha})`;
        ctx.fill();

        // Sun rays
        const rayRot = Date.now() * 0.0003;
        for (let r = 0; r < 12; r++) {
          const ang = (r / 12) * Math.PI * 2 + rayRot;
          const x1 = sunX + Math.cos(ang) * 28;
          const y1 = sunY + Math.sin(ang) * 28;
          const x2 = sunX + Math.cos(ang) * 42;
          const y2 = sunY + Math.sin(ang) * 42;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = `rgba(255,230,100,${sunAlpha * 0.6})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Moon (visible at night)
      if (day < 0.3) {
        const moonAlpha = Math.max(0, 1 - day * 3.5);
        const moonX = w * 0.75;
        const moonY = h * 0.2;
        // Moon glow
        const mg = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 55);
        mg.addColorStop(0, `rgba(200,220,255,${moonAlpha * 0.6})`);
        mg.addColorStop(1, 'rgba(150,180,255,0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 55, 0, Math.PI * 2);
        ctx.fill();
        // Moon crescent
        ctx.beginPath();
        ctx.arc(moonX, moonY, 18, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230,240,255,${moonAlpha})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(moonX + 8, moonY - 4, 14, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nightTop[0]},${nightTop[1]},${nightTop[2]},${moonAlpha})`;
        ctx.fill();
      }

      // Clouds (more visible in daytime)
      const cloudAlpha = day * 0.7;
      if (cloudAlpha > 0.05) {
        clouds.forEach(c => {
          c.x = (c.x + c.speed) % 1.2;
          const cx = c.x * w;
          const cy = c.y * h;
          ctx.save();
          ctx.globalAlpha = cloudAlpha;
          // Draw cloud with multiple circles
          const drawCloud = (x: number, y: number, w2: number, h2: number) => {
            ctx.beginPath();
            ctx.ellipse(x, y, w2 * 0.5, h2 * 0.5, 0, 0, Math.PI * 2);
            ctx.ellipse(x - w2 * 0.3, y + h2 * 0.1, w2 * 0.35, h2 * 0.4, 0, 0, Math.PI * 2);
            ctx.ellipse(x + w2 * 0.3, y + h2 * 0.1, w2 * 0.35, h2 * 0.4, 0, 0, Math.PI * 2);
            ctx.fillStyle = day > 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(255,200,150,0.8)';
            ctx.fill();
          };
          drawCloud(cx, cy, c.w, c.h);
          ctx.restore();
        });
      }

      // Horizon horizon glow for sunrise
      if (day < 0.5) {
        const horizAlpha = Math.sin(t) * 0.6;
        const hg = ctx.createLinearGradient(0, h * 0.5, 0, h);
        hg.addColorStop(0, `rgba(255,100,30,${horizAlpha})`);
        hg.addColorStop(1, `rgba(255,50,0,0)`);
        ctx.fillStyle = hg;
        ctx.fillRect(0, h * 0.5, w, h * 0.5);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
};

/* ─── Floating Particles ─── */
const Particles = ({ isDark }: { isDark: boolean }) => {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${5 + (i * 5.2) % 90}%`,
    width: `${4 + (i * 3) % 8}px`,
    height: `${4 + (i * 3) % 8}px`,
    duration: `${6 + (i * 1.3) % 10}s`,
    delay: `${(i * 0.7) % 8}s`,
    color: i % 3 === 0
      ? 'rgba(168,216,234,0.7)'
      : i % 3 === 1
        ? 'rgba(255,182,193,0.7)'
        : isDark ? 'rgba(144,202,249,0.5)' : 'rgba(255,255,255,0.6)',
  }));

  return (
    <>
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            background: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </>
  );
};

/* ─── Floating 3D Shapes ─── */
const FloatingShapes = ({ isDark }: { isDark: boolean }) => {
  const shapes = [
    { style: 'top-20 left-8 w-16 h-16', anim: 'float-animation', bg: isDark ? 'rgba(126,200,227,0.15)' : 'rgba(168,216,234,0.35)', border: isDark ? '2px solid rgba(126,200,227,0.3)' : '2px solid rgba(91,164,207,0.4)', rotate: '20deg', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
    { style: 'top-32 right-12 w-12 h-12', anim: 'float-animation-2', bg: isDark ? 'rgba(244,143,177,0.15)' : 'rgba(255,182,193,0.35)', border: isDark ? '2px solid rgba(244,143,177,0.3)' : '2px solid rgba(232,120,154,0.4)', rotate: '-15deg', borderRadius: '50%' },
    { style: 'top-1/2 left-4 w-10 h-10', anim: 'float-animation-3', bg: 'transparent', border: isDark ? '2px solid rgba(126,200,227,0.4)' : '2px solid rgba(91,164,207,0.5)', rotate: '45deg', borderRadius: '4px' },
    { style: 'bottom-1/3 right-8 w-14 h-14', anim: 'float-animation', bg: isDark ? 'rgba(126,200,227,0.1)' : 'rgba(168,216,234,0.25)', border: isDark ? '1px solid rgba(126,200,227,0.25)' : '1px solid rgba(91,164,207,0.3)', rotate: '30deg', borderRadius: '30% 70% 70% 30% / 60% 40% 60% 40%' },
    { style: 'bottom-1/4 left-16 w-8 h-8', anim: 'float-animation-2', bg: isDark ? 'rgba(244,143,177,0.1)' : 'rgba(255,182,193,0.25)', border: isDark ? '1px solid rgba(244,143,177,0.3)' : '1px solid rgba(232,120,154,0.4)', rotate: '0deg', borderRadius: '50%' },
    { style: 'top-2/3 right-20 w-6 h-6', anim: 'float-animation-3', bg: 'transparent', border: isDark ? '2px solid rgba(244,143,177,0.4)' : '2px solid rgba(232,120,154,0.5)', rotate: '60deg', borderRadius: '4px' },
  ];
  return (
    <>
      {shapes.map((s, i) => (
        <div
          key={i}
          className={`absolute ${s.style} ${s.anim} hidden sm:block`}
          style={{ background: s.bg, border: s.border, transform: `rotate(${s.rotate})`, borderRadius: s.borderRadius, zIndex: 1 }}
        />
      ))}
    </>
  );
};

/* ─── Orbit Rings ─── */
const OrbitRing = ({ isDark }: { isDark: boolean }) => (
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none hidden lg:block" style={{ zIndex: 1 }}>
    {/* Outer ring */}
    <div className="absolute rounded-full border"
      style={{
        width: 420, height: 420,
        top: -210, left: -210,
        border: `1px solid ${isDark ? 'rgba(126,200,227,0.12)' : 'rgba(91,164,207,0.15)'}`,
        animation: 'spin-slow 40s linear infinite',
      }}>
      <div className="absolute w-3 h-3 rounded-full top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: isDark ? '#90CAF9' : '#5BA4CF', boxShadow: `0 0 10px ${isDark ? '#90CAF9' : '#5BA4CF'}` }} />
    </div>
    {/* Inner ring */}
    <div className="absolute rounded-full"
      style={{
        width: 280, height: 280,
        top: -140, left: -140,
        border: `1px dashed ${isDark ? 'rgba(244,143,177,0.15)' : 'rgba(232,120,154,0.2)'}`,
        animation: 'spin-slow-r 25s linear infinite',
      }}>
      <div className="absolute w-2.5 h-2.5 rounded-full bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
        style={{ background: isDark ? '#F48FB1' : '#E8789A', boxShadow: `0 0 8px ${isDark ? '#F48FB1' : '#E8789A'}` }} />
    </div>
  </div>
);

/* ─── HOME PAGE ─── */
const Home = () => {
  const { isDark } = useTheme();
  const typedText = useTyping(TYPING_STRINGS);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStatsVisible(true);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <main>
      {/* ── HERO SECTION ── */}
      <section
        className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-20 transition-all duration-700 ${isDark ? 'hero-bg-dark' : 'hero-bg-light'}`}
      >
        {/* Animated sky canvas */}
        <SkyBackground isDark={isDark} />

        {/* Floating particles */}
        <Particles isDark={isDark} />

        {/* Floating 3D shapes */}
        <FloatingShapes isDark={isDark} />

        {/* Orbit rings */}
        <OrbitRing isDark={isDark} />

        {/* Main orbs */}
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full blur-3xl pointer-events-none float-animation"
          style={{ background: isDark ? 'radial-gradient(circle, rgba(126,200,227,0.15), transparent)' : 'radial-gradient(circle, rgba(168,216,234,0.4), transparent)', zIndex: 1, opacity: isDark ? 0.3 : 0.4 }} />
        <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl pointer-events-none float-animation-2"
          style={{ background: isDark ? 'radial-gradient(circle, rgba(244,143,177,0.15), transparent)' : 'radial-gradient(circle, rgba(255,182,193,0.4), transparent)', zIndex: 1, opacity: isDark ? 0.3 : 0.4 }} />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">

          {/* Badge */}
          <div className="anim-bounce-in inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 glass"
            style={{ color: isDark ? '#90CAF9' : '#5BA4CF' }}>
            <Zap size={14} className="text-yellow-400" />
            <span className={isDark ? "text-blue-200" : ""}>Innovative Software Solutions Since 2021</span>
          </div>

          {/* Headline */}
          <div className="anim-slide-up mb-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight">
              <span style={{ color: isDark ? '#E8F4FD' : '#1a2332' }}>We Build</span>
            </h1>
          </div>

          {/* Typing text */}
          <div className="anim-slide-up-d1 mb-4 h-16 sm:h-20 lg:h-24 flex items-center justify-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight gradient-text">
              <span className="typing-cursor">{typedText}</span>
            </h1>
          </div>

          <div className="anim-slide-up-d2 mb-8">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight"
              style={{ color: isDark ? '#E8F4FD' : '#1a2332' }}>
              That Matter
            </h1>
          </div>

          <p className="anim-slide-up-d3 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: isDark ? '#E2E8F0' : '#4a5568' }}>
            Morabi Merge Solutions crafts cutting-edge software, mobile apps, and web platforms
            that drive business growth and delight users.
          </p>

          {/* CTA Buttons */}
          <div className="anim-slide-up-d4 flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/portfolio"
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base"
              style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}
            >
              View Our Work <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 glass border"
              style={{
                color: isDark ? '#90CAF9' : '#5BA4CF',
                borderColor: isDark ? 'rgba(126,200,227,0.4)' : 'rgba(91,164,207,0.4)',
              }}
            >
              Start Your Project ✨
            </Link>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="card-3d glass rounded-2xl p-4 text-center"
                style={{
                  opacity: statsVisible ? 1 : 0,
                  transform: statsVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.6s ${0.1 + i * 0.15}s ease`,
                }}
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl sm:text-3xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs mt-1" style={{ color: isDark ? '#CBD5E1' : '#718096' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          style={{ color: isDark ? '#90A4AE' : '#718096' }}>
          <span className="text-xs font-medium">Scroll to explore</span>
          <ChevronDown size={20} className="animate-bounce" />
        </div>
      </section>

      {/* ── Services Preview ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: isDark ? '#0D1B2A' : undefined }}>
        {isDark
          ? <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(13,27,42,0) 0%, rgba(26,10,40,0.3) 100%)' }} />
          : <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(255,240,245,0.5) 100%)' }} />
        }
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 text-white"
              style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ color: isDark ? '#E8F4FD' : '#1f2937' }}>
              Our Core <span className="gradient-text">Services</span>
            </h2>
            <p className="max-w-xl mx-auto" style={{ color: isDark ? '#90A4AE' : '#6b7280' }}>
              From concept to deployment, we deliver end-to-end digital solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Code2 size={32} />, title: 'Custom Software Development', desc: 'Bespoke enterprise solutions built with modern tech stacks, designed for scale and performance.', color: '#A8D8EA', highlight: '#5BA4CF' },
              { icon: <Smartphone size={32} />, title: 'Mobile App Creation', desc: 'Native and cross-platform mobile apps for iOS & Android that users love.', color: '#FFB6C1', highlight: '#E8789A' },
              { icon: <Globe size={32} />, title: 'Web Development', desc: 'Responsive, blazing-fast web applications with exceptional user experiences.', color: '#A8D8EA', highlight: '#5BA4CF' },
            ].map((service, i) => (
              <div key={i} className="service-card glass rounded-3xl p-8 text-left relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2"
                  style={{ background: `radial-gradient(circle, ${service.color}50, transparent)` }} />
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: `${service.color}40`, color: service.highlight }}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: isDark ? '#F8FAFC' : '#1f2937' }}>{service.title}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: isDark ? '#CBD5E1' : '#6b7280' }}>{service.desc}</p>
                <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: service.highlight }}>
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services"
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
              Explore All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="py-16" style={{ background: isDark ? '#0a1520' : undefined }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: isDark ? '#546E7A' : '#9CA3AF' }}>
              Technologies We Master
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {techStack.map((tech, i) => (
              <div key={i} className="card-3d-gentle glass px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 cursor-default"
                style={{ color: i % 2 === 0 ? (isDark ? '#BBDEFB' : '#5BA4CF') : (isDark ? '#F48FB1' : '#E8789A') }}>
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio Preview ── */}
      <section className="py-24" style={{ background: isDark ? '#0D1B2A' : undefined }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 text-white"
              style={{ background: 'linear-gradient(135deg, #E8789A, #5BA4CF)' }}>
              OUR WORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ color: isDark ? '#E8F4FD' : '#1f2937' }}>
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'HealthTrack Pro', category: 'Mobile App', color: '#A8D8EA', emoji: '🏥', id: 1 },
              { title: 'RetailFlow ERP', category: 'Enterprise Software', color: '#FFB6C1', emoji: '🏪', id: 2 },
              { title: 'EduLearn Platform', category: 'Web App', color: '#A8D8EA', emoji: '📚', id: 3 },
            ].map((p) => (
              <Link key={p.id} to={`/case-study/${p.id}`}
                className="portfolio-card rounded-3xl overflow-hidden relative h-56 group"
                style={{ background: isDark ? `rgba(255,255,255,0.05)` : `linear-gradient(135deg, ${p.color}60, ${p.color}20)`, border: isDark ? `1px solid ${p.color}30` : 'none' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-7xl mb-4">{p.emoji}</span>
                  <div className="card-overlay text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: isDark ? '#90A4AE' : '#6b7280' }}>{p.category}</p>
                    <h3 className="text-xl font-bold mt-1" style={{ color: isDark ? '#E8F4FD' : '#1f2937' }}>{p.title}</h3>
                    <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold" style={{ color: '#5BA4CF' }}>
                      View Case Study <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/portfolio"
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 mx-4 sm:mx-8 lg:mx-16 mb-16 rounded-3xl relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #5BA4CF 0%, #E8789A 100%)' }}>
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white"
              style={{
                width: Math.abs(Math.sin(i * 73) * 60) + 10,
                height: Math.abs(Math.sin(i * 73) * 60) + 10,
                left: `${(i * 5.1) % 100}%`,
                top: `${(i * 7.3) % 100}%`,
                opacity: Math.abs(Math.sin(i * 37)) * 0.5,
              }} />
          ))}
        </div>
        <div className="relative z-10 text-center px-6">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
            Let's discuss your project and create a solution that drives real results.
          </p>
          <Link to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white rounded-full font-bold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ color: '#5BA4CF' }}>
            Let's Talk <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
