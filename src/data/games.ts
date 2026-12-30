export interface GameGalleryItem {
  src: string;
  caption: string;
  tag: string;
}

export interface GameTopic {
  id: string;
  label: string;
  heading: string;
  body: string;
  bullets: string[];
}

export interface GameEntryData {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  genre: string;
  status: 'IN DEVELOPMENT' | 'PLAYABLE IN BROWSER';
  year: string;
  accent: string;
  playUrl?: string;
  repoUrl?: string;
  trailerUrl?: string;
  posterUrl: string;
  gallery: GameGalleryItem[];
  stack: string[];
  topics: GameTopic[];
}

export const GAMES: GameEntryData[] = [
  {
    id: 'echoes-of-the-fallen',
    index: '01',
    title: 'Echoes of the Fallen',
    subtitle: '3D dark-fantasy action RPG forged around exploration, directional parry & multi-phase boss hunts.',
    genre: '3D Action RPG · Boss Rush',
    status: 'IN DEVELOPMENT',
    year: '2026',
    accent: '#e8d5a8',
    repoUrl: 'https://github.com/ThiagoHV/EchoesOfTheFallen',
    trailerUrl: '/media/echoes-trailer.mp4',
    posterUrl: '/media/echoes-poster.webp',
    gallery: [
      {
        src: '/media/echoes-01.webp',
        tag: 'Exploration',
        caption: 'Ancient sanctuary portal — stepping into the ruined monolith arena.',
      },
      {
        src: '/media/echoes-02.webp',
        tag: 'Phase I',
        caption: 'Opening boss encounter — aerial meteor barrages & shockwave slams.',
      },
      {
        src: '/media/echoes-03.webp',
        tag: 'Phase II · Fury',
        caption: 'Escalated aggression — five-ray crimson fan bursts & tight dodge windows.',
      },
      {
        src: '/media/echoes-04.webp',
        tag: 'Phase III · Finale',
        caption: 'Final desperate phase — sweeping star-beams and spiral storm barrages.',
      },
    ],
    stack: ['Godot 4', 'Blender', 'C#', '3D Shaders'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Explore forgotten ruins. Hunt the fallen.',
        body: 'Echoes of the Fallen is an atmospheric 3D dark-fantasy action RPG built from the ground up in Godot 4 with custom Blender 3D assets. Traverse silent sanctuaries, uncover ancient arenas, and face towering bosses whose attack patterns evolve mid-fight.',
        bullets: [
          'Atmospheric third-person exploration across ruined sanctuaries',
          'Multi-phase boss encounters with escalating visual & mechanical intensity',
          'Custom 3D models, lighting, and VFX crafted in Blender & Godot 4',
        ],
      },
      {
        id: 'combat',
        label: 'Combat & Bosses',
        heading: 'Deliberate melee, parry timing & phase transitions',
        body: 'Every encounter rewards reading boss telegraphs instead of button-mashing. Dodge through shockwaves, deflect incoming strikes with directional parry timing, and survive sweeping energy patterns in late phases.',
        bullets: [
          'Directional parry & stamina-paced melee combos',
          'Three distinct boss phases with unique arena hazards',
          'Clean camera framing tuned for high-readability 3D boss fights',
        ],
      },
      {
        id: 'roadmap',
        label: 'Current Build',
        heading: 'Active development milestones',
        body: 'The core combat loop, camera controller, sanctuary entry, and full three-phase boss showcase are already playable internally in Godot 4. Next milestones focus on expanding the world map, new bosses, and audio polish.',
        bullets: [
          'Playable 60fps vertical slice with full 3-phase boss fight',
          'Next up: interconnected world zones & additional boss encounters',
          'Full 60fps gameplay trailer available right above in this archive',
        ],
      },
    ],
  },
  {
    id: 'zerodistance',
    index: '02',
    title: 'ZeroDistance',
    subtitle: 'Browser-based 5v5 competitive tactical FPS featuring classic Dust II plant/defuse, Bhop & Surf maps, and a full 3D knife & weapon arsenal.',
    genre: '5v5 Competitive FPS · Bhop & Surf',
    status: 'PLAYABLE IN BROWSER',
    year: '2026',
    accent: '#cbd5e1',
    playUrl: 'https://zero-distance-git.vercel.app',
    repoUrl: 'https://github.com/ThiagoHV/ZeroDistance',
    trailerUrl: '/media/zerodistance-trailer-v4.mp4',
    posterUrl: '/media/zerodistance-mirage.webp',
    gallery: [
      {
        src: '/media/zerodistance-howl.webp',
        tag: '5v5 · Dust II',
        caption: '5v5 Competitive on Dust II & Mirage — M4A4 Howl 5-kill Ace, AK-47 Wild Lotus triple & Purple AWP 230 HS.',
      },
      {
        src: '/media/zerodistance-bhop-live.webp',
        tag: 'Bhop · Egypt',
        caption: 'High-speed Bunny Hop runs across Bhop Eazy V2 & Bhop Egypt spinning the Talon & Butterfly knives.',
      },
      {
        src: '/media/zerodistance-surf-v3.webp',
        tag: 'Surf · Flow',
        caption: 'Unbroken 60fps ramp flow — boost rings, 180° banked curve & canyon finish spinning Butterfly Gamma Doppler P2.',
      },
      {
        src: '/media/zerodistance-04.webp',
        tag: '3D Arsenal',
        caption: 'Interactive 3D knife & skin showcase — Butterfly Knife Gamma Doppler P2, Karambit, M9 Bayonet & more.',
      },
    ],
    stack: ['JavaScript', 'Three.js', 'HTML5', 'CSS3', 'Vercel'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Competitive 5v5 tactical FPS — zero download',
        body: 'ZeroDistance brings CS-inspired 5v5 bomb defusal, ranked cloud career progression (MMR, K/D, headshot %, win rate), and crisp Three.js WebGL visuals straight to any modern browser.',
        bullets: [
          '5v5 Competitive Plant/Defuse on classic maps like Dust II with tactical bots & utilities',
          'Cloud-tracked ranked profile with MMR, level progression & match statistics',
          'Instant browser launch with zero installer or heavy runtime',
        ],
      },
      {
        id: 'modes',
        label: 'Bhop, Surf & Arsenal',
        heading: 'Movement physics & interactive 3D knife inspect',
        body: 'Beyond competitive matches, ZeroDistance includes dedicated Bhop and Surf movement maps plus a full 3D Arsenal where players equip and inspect weapons, gloves, and iconic knives.',
        bullets: [
          'Dedicated Bhop & Surf 3D obstacle courses with air-strafe movement',
          'Interactive 3D Arsenal featuring Butterfly Knife, Karambit, M9 Bayonet & custom finishes',
          'Custom operator loadouts, recoil control & 60fps pointer-lock aiming',
        ],
      },
    ],
  },
  {
    id: 'projectchaos',
    index: '03',
    title: 'ProjectChaos',
    subtitle: 'High-speed neon bullet-hell boss rush built in Godot & WebAssembly with golden parry counters, Ruptura bursts & Supabase cloud saves.',
    genre: 'Bullet-Hell Boss Rush · WASM',
    status: 'PLAYABLE IN BROWSER',
    year: '2026',
    accent: '#cbd5e1',
    playUrl: 'https://project-chaos-thiagohv.vercel.app',
    repoUrl: 'https://github.com/ThiagoHV/ProjectChaos',
    trailerUrl: '/media/projectchaos-trailer-v2.mp4',
    posterUrl: '/media/projectchaos-02.webp',
    gallery: [
      {
        src: '/media/projectchaos-01.webp',
        tag: 'Boss Intro',
        caption: 'ORBIT — "Nada permanece imóvel. Nem você." Dual orbiting cores materialize.',
      },
      {
        src: '/media/projectchaos-02.webp',
        tag: 'Orbital Apocalypse',
        caption: 'Dense neon bullet-hell patterns requiring tight 360° dashes & positioning.',
      },
      {
        src: '/media/projectchaos-03.webp',
        tag: 'Parry & Stun',
        caption: 'Precision golden parry deflects boss energy into an Atordoado counter-attack window.',
      },
      {
        src: '/media/projectchaos-04.webp',
        tag: 'Ruptura Burst',
        caption: 'Ruptura shockwave interrupts boss patterns with massive burst damage.',
      },
    ],
    stack: ['Godot Engine', 'WebAssembly', 'Supabase', 'Vercel'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Precision dashes, golden parries & S+ boss mastery',
        body: 'ProjectChaos pits NEX against relentless multi-phase geometric bosses like ORBIT inside a razor-sharp 360° neon arena — exported cleanly from Godot to WebAssembly with cloud-synced progress.',
        bullets: [
          '360° twin-stick arena combat with crisp dash i-frames & combo multipliers',
          'Timed golden Parry system that stuns bosses for massive counter-attack windows',
          'Ruptura shockwave bursts that cancel incoming bullet patterns mid-phase',
        ],
      },
      {
        id: 'architecture',
        label: 'Architecture',
        heading: 'Engineered for browser WebAssembly',
        body: 'Configured with cross-origin isolation headers (COOP/COEP) for SharedArrayBuffer support and connected to Supabase so player progression and high-rank clears persist in the cloud.',
        bullets: [
          'Native Godot 60fps gameplay running directly inside the browser via WASM',
          'Cloud account & save synchronization powered by Supabase',
          'Watch the 60fps highlight trailer above or launch the live build in one click',
        ],
      },
    ],
  },
  {
    id: 'space-racer',
    index: '04',
    title: 'Space Racer',
    subtitle: 'High-velocity cosmic dodger that erupts into intense multi-phase bullet-hell boss encounters — pure HTML5 Canvas at 60fps.',
    genre: 'Arcade Dodger · Bullet-Hell Bosses',
    status: 'PLAYABLE IN BROWSER',
    year: '2026',
    accent: '#cbd5e1',
    playUrl: 'https://thiagohv.github.io/dodge/',
    trailerUrl: '/media/spaceracer-trailer-v2.mp4',
    posterUrl: '/media/spaceracer-04.webp',
    gallery: [
      {
        src: '/media/spaceracer-01.webp',
        tag: 'Arcade Run',
        caption: 'High-speed space dodging — weaving through hazards while stacking x10 coin multipliers.',
      },
      {
        src: '/media/spaceracer-02.webp',
        tag: 'Boss Incoming',
        caption: 'Warning siren flashes as the crimson cosmic boss awakens over the arena.',
      },
      {
        src: '/media/spaceracer-03.webp',
        tag: 'Anel do Caos',
        caption: 'Inverted blue vortexes, rotating chaos rings & multi-directional crimson novas.',
      },
      {
        src: '/media/spaceracer-04.webp',
        tag: 'Execução Suprema',
        caption: 'Twin crimson eye-beams sweep across the arena before Phase 3 Rage ignites.',
      },
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS3', 'GitHub Pages'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Arcade space velocity meets Undertale-style boss arenas',
        body: 'Space Racer starts as a razor-sharp space dodger chaining coin multipliers up to x10 — then flips the screen into claustrophobic multi-phase boss battles packed with distinct bullet-hell attacks.',
        bullets: [
          'Fast-paced arcade survival & coin multiplier runs leading into Boss triggers',
          'Multi-phase Boss Battles: Quarto Mortal, Espiral Invertida, Anel do Caos & Execução Suprema',
          'Phase 3 Rage mode with escalating crimson visuals and rapid-fire patterns',
        ],
      },
      {
        id: 'tech',
        label: 'Engine & Flow',
        heading: 'Zero dependencies, instant 60fps canvas action',
        body: 'Handcrafted in pure HTML5 Canvas and vanilla JavaScript with zero external engines — loads in milliseconds and plays smoothly on desktop or touch devices.',
        bullets: [
          'Pure HTML5 Canvas 60fps rendering with custom glow, laser & particle effects',
          'Zero-latency controls with instant replay loop',
          'Playable live anytime directly at thiagohv.github.io/dodge',
        ],
      },
    ],
  },
];
