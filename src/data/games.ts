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
        body: 'Every encounter rewards reading boss telegraphs instead of button-mashing. Dodge through shockwaves, deflect incoming strikes with directional parry timing, and survive sweeping bullet-hell energy patterns in late phases.',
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
    subtitle: 'Browser-based 3D tactical sniper FPS with classic maps, custom operators & zero-install WebGL.',
    genre: '3D Tactical Sniper FPS',
    status: 'PLAYABLE IN BROWSER',
    year: '2026',
    accent: '#cbd5e1',
    playUrl: 'https://zero-distance-git.vercel.app',
    repoUrl: 'https://github.com/ThiagoHV/ZeroDistance',
    posterUrl: '/media/zerodistance.webp',
    gallery: [
      {
        src: '/media/zerodistance.webp',
        tag: 'Live Build',
        caption: 'ZeroDistance — 3D tactical sniper FPS running natively in the browser.',
      },
    ],
    stack: ['JavaScript', 'Three.js', 'HTML5', 'CSS3', 'Vercel'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Precision 3D sniping directly in your browser',
        body: 'ZeroDistance brings classic tactical FPS atmosphere to the web with zero downloads. Powered by Three.js and WebGL, it drops you straight into 3D arenas with responsive scope mechanics and stylized operators.',
        bullets: [
          'Instant browser launch — no installer or heavy engine runtime',
          'Real-time 3D rendering powered by Three.js',
          'Classic map layouts & selectable custom operators',
        ],
      },
      {
        id: 'mechanics',
        label: 'Mechanics',
        heading: 'Tight aim feel & crisp WebGL performance',
        body: 'Built around snappy pointer-lock aiming, clean HUD feedback, and smooth frame pacing on desktop browsers.',
        bullets: [
          'First-person pointer-lock camera with sniper scope zoom',
          'Lightweight asset pipeline hosted globally on Vercel',
          'Optimized for smooth 60fps browser gameplay',
        ],
      },
    ],
  },
  {
    id: 'projectchaos',
    index: '03',
    title: 'ProjectChaos',
    subtitle: 'Fast-paced Godot action game compiled to WebAssembly with persistent Supabase cloud saves.',
    genre: 'Action · WebAssembly',
    status: 'PLAYABLE IN BROWSER',
    year: '2026',
    accent: '#cbd5e1',
    playUrl: 'https://project-chaos-thiagohv.vercel.app',
    repoUrl: 'https://github.com/ThiagoHV/ProjectChaos',
    posterUrl: '/media/projectchaos.webp',
    gallery: [
      {
        src: '/media/projectchaos.webp',
        tag: 'Live Build',
        caption: 'ProjectChaos — Godot engine action game running via WebAssembly.',
      },
    ],
    stack: ['Godot Engine', 'WebAssembly', 'Supabase', 'Vercel'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Native Godot feel, zero-friction web delivery',
        body: 'ProjectChaos pairs Godot’s responsive gameplay loop with a WebAssembly export pipeline and Supabase cloud persistence — so players can jump in from any browser and keep their progress synced.',
        bullets: [
          'Built in Godot and exported cleanly to WebAssembly (WASM)',
          'Cloud save synchronization backed by Supabase',
          'Deployed on Vercel with proper cross-origin isolation headers',
        ],
      },
      {
        id: 'architecture',
        label: 'Architecture',
        heading: 'Engineered for browser WebAssembly',
        body: 'Configured with custom COOP/COEP headers for SharedArrayBuffer support, keeping Godot’s WebAssembly runtime fast and reliable across modern browsers.',
        bullets: [
          'Cross-origin isolated Vercel deployment for WASM threading',
          'Cloud backend integration for player profiles & progression',
          'Full gameplay loop playable directly in one click',
        ],
      },
    ],
  },
  {
    id: 'space-racer',
    index: '04',
    title: 'Space Racer',
    subtitle: 'High-velocity arcade space dodger built for pure reflexes, escalating speed & instant replayability.',
    genre: 'Arcade · Reflex Dodger',
    status: 'PLAYABLE IN BROWSER',
    year: '2026',
    accent: '#cbd5e1',
    playUrl: 'https://thiagohv.github.io/dodge/',
    posterUrl: '/media/spaceracer.webp',
    gallery: [
      {
        src: '/media/spaceracer.webp',
        tag: 'Live Build',
        caption: 'Space Racer Definitivo — pure HTML5 Canvas high-speed arcade dodging.',
      },
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS3', 'GitHub Pages'],
    topics: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'Zero bloat. Pure arcade reflex.',
        body: 'Space Racer strips browser gaming down to its purest form: weave through relentless cosmic hazards as velocity ramps up second by second, chasing higher scores with instant restarts.',
        bullets: [
          'Built in pure HTML5 Canvas & vanilla JavaScript — loads in milliseconds',
          'Progressive difficulty curve that rewards razor-sharp reflexes',
          'Playable live anytime directly from GitHub Pages',
        ],
      },
      {
        id: 'controls',
        label: 'Controls & Flow',
        heading: 'Instant pick-up-and-play loop',
        body: 'Designed for zero-latency movement and one-tap restarts so every run flows straight into the next.',
        bullets: [
          'Responsive keyboard & touch-friendly arcade controls',
          'Smooth 60fps canvas loop with zero external dependencies',
          'Hosted live at thiagohv.github.io/dodge',
        ],
      },
    ],
  },
];
