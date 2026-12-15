import { memo, useId } from 'react';

/**
 * Consciente Creativo — Luminous Royal-Violet & Metallic Gold Backdrop System
 * Directly calibrated to the vibrant royal indigo-violet tones, luminous
 * orchid-purple satin waves, tapered gold ribbons, and radial rosette geometry
 * of the brand's artistic reference.
 */

export const GlobalAmbientCanvas = memo(function GlobalAmbientCanvas() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Luminous Royal Indigo-Violet Base Gradient (matching reference palette) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 70% at 50% 10%, #3b208c 0%, #2b176b 42%, #201054 78%, #180b42 100%)',
        }}
      />

      {/* Upper & Mid Luminous Amethyst-Orchid Atmospheric Bloom */}
      <div
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[1200px] h-[740px] rounded-full animate-aura-breathe"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.34) 0%, rgba(124, 58, 237, 0.18) 45%, transparent 72%)',
        }}
      />

      {/* Soft Orchid-Magenta Accent Glow on Left Flank */}
      <div
        className="absolute top-[22%] -left-32 w-[680px] h-[680px] rounded-full opacity-65"
        style={{
          background:
            'radial-gradient(circle at center, rgba(168, 85, 247, 0.24) 0%, rgba(109, 40, 217, 0.1) 50%, transparent 72%)',
        }}
      />

      {/* Lower Royal Purple & Warm Gold Ambient Depth */}
      <div
        className="hidden lg:block absolute bottom-[-160px] right-[-120px] w-[760px] h-[760px] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle at center, rgba(124, 58, 237, 0.26) 0%, rgba(212, 175, 55, 0.08) 42%, transparent 72%)',
        }}
      />

      {/* Ultra-subtle tactile luxury grain */}
      <div className="absolute inset-0 bg-luxury-grain opacity-[0.02] mix-blend-overlay" />
    </div>
  );
});

/**
 * Delicate concentric petal/rosette wireframe inspired by the reference poster's
 * visible violet geometric motif.
 */
function RadialRosetteSvg({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const fadeId = `rosetteFade-${uid}`;
  const goldHintId = `rosetteGoldHint-${uid}`;
  const angles = [0, 30, 60, 90, 120, 150];

  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id={fadeId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#5b21b6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={goldHintId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <g stroke={`url(#${fadeId})`} strokeWidth="1.35">
        <circle cx="300" cy="300" r="88" />
        <circle cx="300" cy="300" r="158" strokeDasharray="3 6" />
        <circle cx="300" cy="300" r="236" />
        <circle cx="300" cy="300" r="286" strokeOpacity="0.5" />
      </g>

      <g stroke={`url(#${goldHintId})`} strokeWidth="1.25">
        {angles.map((angle) => (
          <ellipse
            key={angle}
            cx="300"
            cy="300"
            rx="72"
            ry="255"
            transform={`rotate(${angle} 300 300)`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Hero Backdrop — Vibrant Royal Violet & Luminous Gold (100%)
 * Features:
 * - Brighter royal indigo-violet canvas (#2c186e -> #4b24a8)
 * - Sweeping luminous amethyst/orchid silk waves
 * - Visible delicate radial rosette geometry
 * - Vivid tapered metallic gold ribbons
 * - Soft, translucent violet center protection (never blackened) for crisp legibility
 */
export const HeroArtBackdrop = memo(function HeroArtBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      {/* Luminous royal purple & orchid center-left glow (echoing reference poster lighting) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 72% at 45% 28%, rgba(124, 58, 237, 0.34) 0%, rgba(76, 29, 149, 0.22) 48%, rgba(32, 16, 84, 0) 82%)',
        }}
      />

      {/* Warm golden-violet glow behind upper-right & lower-left ribbons */}
      <div
        className="absolute -top-20 -right-20 w-[520px] h-[520px] rounded-full opacity-75 animate-aura-breathe"
        style={{
          background:
            'radial-gradient(circle at center, rgba(250, 204, 21, 0.16) 0%, rgba(147, 51, 234, 0.24) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-[-100px] -left-20 w-[520px] h-[520px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle at center, rgba(168, 85, 247, 0.28) 0%, rgba(212, 175, 55, 0.1) 48%, transparent 76%)',
        }}
      />

      {/* Radial Rosette Linework clearly integrated into the violet field */}
      <div className="hidden md:block absolute -left-44 top-1/2 -translate-y-1/2 w-[660px] h-[660px] opacity-[0.2]">
        <RadialRosetteSvg className="w-full h-full animate-mandala-slow" />
      </div>
      <div className="absolute right-[-180px] sm:right-[-140px] -top-24 w-[520px] sm:w-[700px] h-[520px] sm:h-[700px] opacity-[0.16] md:opacity-[0.22]">
        <RadialRosetteSvg className="w-full h-full" />
      </div>

      {/* Layered Luminous Violet Silk Waves + Vivid Tapered Metallic Gold Ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          {/* Brighter royal purple & orchid satin wave gradients */}
          <linearGradient id="heroPurpleWave1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#6d28d9" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#2e1065" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="heroPurpleWave2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#5b21b6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1e104d" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroPurpleWave3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroPurpleEdgeHighlight" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0" />
            <stop offset="45%" stopColor="#e9d5ff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>

          {/* Signature Vivid Metallic Gold Ribbon Gradients */}
          <linearGradient id="heroGoldRibbonTop" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#C29D29" stopOpacity="0" />
            <stop offset="18%" stopColor="#EAB308" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#FEF08A" stopOpacity="1" />
            <stop offset="80%" stopColor="#D4AF37" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#9c7b1b" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroGoldRibbonBottom" x1="0%" y1="70%" x2="100%" y2="30%">
            <stop offset="0%" stopColor="#9c7b1b" stopOpacity="0" />
            <stop offset="16%" stopColor="#EAB308" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#FEF08A" stopOpacity="1" />
            <stop offset="78%" stopColor="#D4AF37" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#8C6A11" stopOpacity="0" />
          </linearGradient>

          <filter id="goldSoftGlow" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Satin Purple Wave Layer A */}
        <g className="animate-ribbon-a">
          <path
            d="M-120 265 C 260 115, 620 420, 1060 180 C 1260 70, 1420 120, 1560 40 L 1560 -60 L -120 -60 Z"
            fill="url(#heroPurpleWave1)"
          />
          <path
            d="M-100 267 C 260 117, 620 422, 1060 182 C 1260 72, 1420 122, 1560 42"
            stroke="url(#heroPurpleEdgeHighlight)"
            strokeWidth="1.6"
          />
        </g>

        {/* Satin Purple Wave Layer B */}
        <g className="animate-ribbon-b">
          <path
            d="M-140 760 C 190 610, 520 820, 920 650 C 1180 540, 1360 600, 1580 460 L 1580 980 L -140 980 Z"
            fill="url(#heroPurpleWave2)"
          />
          <path
            d="M-140 758 C 190 608, 520 818, 920 648 C 1180 538, 1360 598, 1580 458"
            stroke="url(#heroPurpleEdgeHighlight)"
            strokeWidth="1.4"
          />
        </g>

        {/* Sweeping Mid-Left Orchid Fold (signature wave behind hero copy, soft & atmospheric) */}
        <path
          d="M -120 420 C 180 310, 480 480, 860 360 C 1140 270, 1360 350, 1560 220 L 1560 560 C 1240 620, 860 490, 460 590 C 160 665, -40 580, -120 560 Z"
          fill="url(#heroPurpleWave3)"
          opacity="0.75"
        />

        {/* Secondary deep diagonal silk fold top-right */}
        <path
          d="M 880 -40 C 980 180, 1180 320, 1540 240 L 1540 -40 Z"
          fill="url(#heroPurpleWave2)"
          opacity="0.8"
        />

        {/* Upper-Right Tapered Metallic Gold Ribbon */}
        <g className="animate-ribbon-a animate-gold-sheen opacity-70 md:opacity-95">
          <path
            d="M 620 -18 C 830 92, 1090 165, 1490 94 C 1120 188, 840 110, 620 -18 Z"
            fill="url(#heroGoldRibbonTop)"
            filter="url(#goldSoftGlow)"
          />
          <path
            d="M 790 22 C 980 128, 1210 198, 1495 160"
            stroke="url(#heroGoldRibbonTop)"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </g>

        {/* Lower Sweeping Tapered Metallic Gold Ribbon */}
        <g className="animate-ribbon-b animate-gold-sheen opacity-75 md:opacity-95">
          <path
            d="M -90 695 C 210 835, 590 790, 960 690 C 1190 628, 1360 660, 1520 600 C 1355 678, 1190 650, 955 714 C 585 816, 210 856, -90 695 Z"
            fill="url(#heroGoldRibbonBottom)"
            filter="url(#goldSoftGlow)"
          />
          <path
            d="M -60 728 C 240 858, 610 822, 1020 726 C 1220 678, 1370 695, 1510 648"
            stroke="url(#heroGoldRibbonBottom)"
            strokeWidth="1.35"
            opacity="0.65"
          />
        </g>
      </svg>

      {/* Soft Royal-Violet Contrast Cushion (preserves luminous purple tone while keeping text crisp) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 45%, rgba(28, 14, 72, 0.44) 0%, rgba(36, 18, 92, 0.16) 62%, transparent 100%)',
        }}
      />

      {/* Seamless Royal-Violet Bottom Blend into WhyChooseUs */}
      <div
        className="absolute bottom-0 inset-x-0 h-28"
        style={{
          background:
            'linear-gradient(to bottom, rgba(35, 18, 90, 0) 0%, rgba(32, 16, 82, 0.45) 100%)',
        }}
      />
    </div>
  );
});

/**
 * Section Ambient Layer — Brighter royal violet palette with progressive graphic restraint
 */
export const SectionArtBackdrop = memo(function SectionArtBackdrop({
  variant,
}: {
  variant: 'pillars' | 'services' | 'showcase' | 'process' | 'quote';
}) {
  if (variant === 'pillars') {
    return (
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(32,16,82,0.45) 0%, rgba(42,22,106,0.28) 50%, rgba(30,15,76,0.42) 100%)',
          }}
        />
        <div
          className="absolute top-1/3 -left-28 w-[540px] h-[540px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at center, rgba(139, 92, 246, 0.22) 0%, transparent 70%)',
          }}
        />
        <div
          className="hidden md:block absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at center, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full opacity-80"
        >
          <defs>
            <linearGradient id="pillarsWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#5b21b6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#24125c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pillarsGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
              <stop offset="45%" stopColor="#FEF08A" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#D4AF37" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -80 120 C 320 260, 740 40, 1180 190 C 1340 245, 1440 210, 1520 175 L 1520 -40 L -80 -40 Z"
            fill="url(#pillarsWave)"
          />
          <path
            d="M 180 78 C 520 185, 890 42, 1420 148"
            stroke="url(#pillarsGoldLine)"
            strokeWidth="1.4"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'services') {
    return (
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(30,15,76,0.42) 0%, rgba(38,20,96,0.24) 50%, rgba(32,16,82,0.4) 100%)',
          }}
        />
        {/* Subtle geometric rosette behind upper header (clearly visible royal violet tone, calm behind cards) */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[780px] opacity-[0.12]">
          <RadialRosetteSvg className="w-full h-full" />
        </div>
        <div
          className="absolute top-1/3 right-[-120px] w-[560px] h-[560px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at center, rgba(139, 92, 246, 0.18) 0%, transparent 72%)',
          }}
        />
        <div
          className="hidden md:block absolute bottom-10 left-[-100px] w-[440px] h-[440px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at center, rgba(168, 85, 247, 0.14) 0%, transparent 70%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'showcase') {
    return (
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(32,16,82,0.4) 0%, rgba(44,23,110,0.26) 50%, rgba(28,14,72,0.4) 100%)',
          }}
        />
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[780px] h-[400px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full opacity-75"
        >
          <defs>
            <linearGradient id="showcaseSilk" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#5b21b6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1e104d" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="showcaseGoldArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
              <stop offset="50%" stopColor="#FEF08A" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 1520 120 C 1100 280, 740 110, 320 260 C 120 330, -40 280, -120 240 L -120 820 L 1520 820 Z"
            fill="url(#showcaseSilk)"
          />
          <path
            d="M -60 720 C 320 620, 780 760, 1460 650"
            stroke="url(#showcaseGoldArc)"
            strokeWidth="1.35"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'process') {
    return (
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(28,14,72,0.4) 0%, rgba(36,18,90,0.28) 50%, rgba(28,14,72,0.42) 100%)',
          }}
        />
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden md:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[320px] opacity-75"
        >
          <defs>
            <linearGradient id="processThread" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
              <stop offset="25%" stopColor="#a78bfa" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#FEF08A" stopOpacity="0.58" />
              <stop offset="75%" stopColor="#a78bfa" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 210 C 320 130, 560 280, 760 195 C 980 105, 1200 250, 1440 170"
            stroke="url(#processThread)"
            strokeWidth="1.75"
          />
        </svg>
      </div>
    );
  }

  // variant === 'quote' — Closing crescendo in rich royal violet + gold ribbon
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,14,72,0.42) 0%, rgba(44,23,110,0.3) 55%, rgba(22,11,59,0.85) 100%)',
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-[520px] h-[520px] rounded-full animate-aura-breathe"
        style={{
          background:
            'radial-gradient(circle at center, rgba(139, 92, 246, 0.25) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-4 left-6 w-[400px] h-[400px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at center, rgba(234, 179, 8, 0.14) 0%, transparent 70%)',
        }}
      />

      <div className="hidden lg:block absolute -left-36 bottom-12 w-[520px] h-[520px] opacity-[0.14]">
        <RadialRosetteSvg className="w-full h-full" />
      </div>

      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="quotePurpleWave" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#4c1d95" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1e104d" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="quoteGoldRibbon" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#9c7b1b" stopOpacity="0" />
            <stop offset="22%" stopColor="#EAB308" stopOpacity="0.82" />
            <stop offset="54%" stopColor="#FEF08A" stopOpacity="0.98" />
            <stop offset="82%" stopColor="#D4AF37" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#7c5e10" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -100 520 C 260 660, 680 450, 1080 610 C 1280 685, 1410 640, 1540 590 L 1540 800 L -100 800 Z"
          fill="url(#quotePurpleWave)"
        />
        <g className="animate-ribbon-a" opacity="0.85">
          <path
            d="M -80 640 C 250 740, 610 690, 980 620 C 1200 578, 1360 605, 1510 560 C 1355 618, 1195 595, 975 638 C 605 710, 250 755, -80 640 Z"
            fill="url(#quoteGoldRibbon)"
          />
        </g>
      </svg>
    </div>
  );
});
