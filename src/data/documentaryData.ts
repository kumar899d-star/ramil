import { VideoData, HookCritique, TensionPoint, SafetyCheckItem, TitleOption, ThumbnailConcept, SeoPackage } from '../types';

export const CURRENT_VIDEO: VideoData = {
  id: 'ramil-herrera-doc',
  title: 'The Manila Transplant Syndicate',
  caseName: 'Dr. Ramil Herrera Organ Trafficking Network',
  location: 'Manila, Philippines',
  duration: '00:49',
  projectedCtr: '11.8%',
  avdForecast: '68%',
  channelScore: 92,
  status: 'optimal'
};

export const HOOK_ANALYSIS: HookCritique = {
  timeframe: '00:00 - 00:08 (First 8s)',
  score: 84,
  retentionEstimate: '78% at 30s',
  strengths: [
    'Immediate high-concept mystery: Patient wakes up in a private clinic with an unexplained incision.',
    'Atmospheric 3D mannequin rendering builds an eerie clinical mood without violating YouTube gore policies.',
    'Fast-paced narrative hook jumps directly into the premise without filler intros.'
  ],
  weaknesses: [
    'The 0:00 - 0:05 window lacks an emotional anchor or direct voice recording before introducing the location date.',
    'Narration phrase "Take a look at what happened" at 0:08 is a cliché crime transition that momentarily slows psychological momentum.'
  ],
  growthHack: {
    title: '3-Second Audio Flash-Forward Insertion',
    description: 'Insert a 3-second distorted emergency tape snippet or sister interrogation quote before "October 4th" at 0:00.',
    currentAudio: '"October 4th, a private clinic outside Manila. A patient wakes up..."',
    proposedAudio: '"[SFX: Heart Monitor Pulse] \'They told me it was an appendix removal... my kidney was gone.\' -> [00:02] October 4th, Manila..."',
    expectedGain: '+14% Retention Boost in the first 15 seconds'
  }
};

export const TENSION_POINTS: TensionPoint[] = [
  {
    timestamp: '00:00',
    seconds: 0,
    label: 'The Cold Opening',
    tensionLevel: 85,
    type: 'peak',
    description: 'A patient wakes up with a fresh incision and no memory of consent.',
    editSuggestion: 'Add sub-bass swell and heartbeat FX as incision graphic zooms in.',
    audioAdjustment: 'Boost voiceover low-end (+2dB at 120Hz) for deep narrative voice presence.'
  },
  {
    timestamp: '00:09',
    seconds: 9,
    label: 'Dr. Herrera Profile',
    tensionLevel: 62,
    type: 'lull',
    description: 'Credentials of Dr. Ramil Herrera: board-certified transplant surgeon.',
    editSuggestion: 'LULL RISK: Credentials narration drags slightly. Insert quick flash-cut of medical license decaying into dollar stacks.',
    audioAdjustment: 'Introduce subtle metallic pulse FX under "six years he ran one of the largest networks".'
  },
  {
    timestamp: '00:22',
    seconds: 22,
    label: 'Marisol\'s Death',
    tensionLevel: 94,
    type: 'peak',
    description: 'Donor Marisol dies from untreated complications in 2019.',
    editSuggestion: 'EMOTIONAL CORE: Sudden drop in music volume at 0:26 lets the tragedy linger.',
    audioAdjustment: 'Mute background synth for 1.5 seconds right after "died from untreated complication".'
  },
  {
    timestamp: '00:30',
    seconds: 30,
    label: 'Sister\'s Investigation & SWAT Raid',
    tensionLevel: 89,
    type: 'peak',
    description: 'Sister dismantles network; SWAT raid exposes $11M in shell accounts.',
    editSuggestion: 'SWAT raid visual cut at 0:34 is very abrupt. Extend exhibit A folder zoom by 0.8s.',
    audioAdjustment: 'Add siren echo and courtroom gavel thump on "convicted of trafficking and manslaughter".'
  },
  {
    timestamp: '00:40',
    seconds: 40,
    label: 'The Ongoing Reality',
    tensionLevel: 78,
    type: 'cliffhanger',
    description: 'The waiting list still exists; someone right now is offered a shortcut.',
    editSuggestion: 'Chilling lingering end screen. Hold on ticking clock silhouette before blackout.',
    audioAdjustment: 'Fade out music abruptly on "offering them a shortcut" leaving clock ticking sound effect.'
  }
];

export const SAFETY_CHECKS: SafetyCheckItem[] = [
  {
    category: 'Gore & Medical Graphic Imagery',
    status: 'passed',
    riskLevel: 'Low',
    details: 'Uses 3D mannequin models and surgical stitch overlays instead of real human body footage.',
    recommendation: 'Complies 100% with YouTube Graphic Violence Policy. Do not swap with real operation footage.'
  },
  {
    category: 'Demonetization Keywords',
    status: 'warning',
    riskLevel: 'Medium',
    details: 'Mentions "organ network", "trafficking", "manslaughter", and "illegal organ".',
    recommendation: 'Ensure video metadata specifies "Investigative News & Historical True Crime Documentary" context.'
  },
  {
    category: 'Victim Respect & Tone Balance',
    status: 'passed',
    riskLevel: 'Low',
    details: 'Highlights Marisol\'s sister as the heroic investigator taking down the crime ring.',
    recommendation: 'Tone remains objective, respectful, and anti-exploitation.'
  },
  {
    category: 'Copyright & Fair Use Audio',
    status: 'passed',
    riskLevel: 'Low',
    details: 'Synthetic soundtrack and original voiceover rendering.',
    recommendation: 'No automated ContentID strikes detected.'
  }
];

export const TITLE_OPTIONS: TitleOption[] = [
  {
    id: 't1',
    title: 'The Surgeon Who Sold His Patients\' Organs',
    angle: 'Mysterious',
    ctrRating: '12.4%',
    curiosityScore: 95,
    rationale: 'Simple, shocking high-concept premise that triggers intense cognitive gap.'
  },
  {
    id: 't2',
    title: 'He Was Manila\'s Top Transplant Doctor. Then Patients Started Vanishing.',
    angle: 'Psychological',
    ctrRating: '11.8%',
    curiosityScore: 92,
    rationale: 'Establishes authority before delivering a sinister narrative subversion.'
  },
  {
    id: 't3',
    title: 'How a $11,000,000 Illegal Organ Syndicate Was Busted',
    angle: 'Analytical',
    ctrRating: '10.9%',
    curiosityScore: 88,
    rationale: 'Appeals to investigative finance and true crime documentary enthusiasts.'
  },
  {
    id: 't4',
    title: '"I Woke Up From Surgery With a Fresh Incision"',
    angle: 'High-Stakes',
    ctrRating: '12.1%',
    curiosityScore: 96,
    rationale: 'First-person victim quote creates immediate visceral empathy.'
  },
  {
    id: 't5',
    title: 'The Sister Who Exposed a Multi-Million Dollar Medical Crime Network',
    angle: 'Investigative',
    ctrRating: '10.5%',
    curiosityScore: 85,
    rationale: 'Empowering hero-driven arc that appeals to long-form documentary viewers.'
  }
];

export const THUMBNAIL_CONCEPTS: ThumbnailConcept[] = [
  {
    id: 'thumb1',
    name: 'The Surgical Mask Split',
    composition: 'Split-screen composition: Left side features a doctor in surgical scrubs holding a scalp with glowing red eyes; Right side shows dark stacks of dollar bills and a red stitch outline.',
    focalPoint: 'High contrast doctor eyes with 35% background gaussian blur.',
    lightingAndAtmosphere: 'Cold blue surgical lighting contrasted against fiery red accent glow.',
    textOverlay: '$11,000,000 SECRET',
    ctrBoost: '+3.2% estimated CTR gain',
    bgGradient: 'from-blue-950 via-zinc-900 to-red-950',
    badge: 'TOP CHOICE'
  },
  {
    id: 'thumb2',
    name: 'The Clinic Evidence Board',
    composition: 'Dark desk scene featuring a glowing lamp, red string connecting Dr. Ramil Herrera photo to Manila clinic, shell bank accounts, and a highlighted medical report.',
    focalPoint: 'Red string intersection pointing to highlighted "CONFIDENTIAL: CASE 2C194".',
    lightingAndAtmosphere: 'Chiaroscuro shadow lighting with warm desk lamp beam.',
    textOverlay: 'STOLEN FOR PROFIT',
    ctrBoost: '+2.4% estimated CTR gain',
    bgGradient: 'from-amber-950 via-zinc-900 to-zinc-950',
    badge: 'INVESTIGATIVE'
  },
  {
    id: 'thumb3',
    name: 'The Waiting Room Nightmare',
    composition: 'Cinematic wide shot of identical featureless mannequins sitting in a desolate hospital hallway under flickering neon lights, with a glowing red clock counting down.',
    focalPoint: 'Central mannequin looking at a illuminated smartphone screen.',
    lightingAndAtmosphere: 'Eerie greenish-cyan fluorescent hospital tint with dark vignette.',
    textOverlay: 'NO WAITING LIST',
    ctrBoost: '+2.8% estimated CTR gain',
    bgGradient: 'from-emerald-950 via-zinc-900 to-red-950',
    badge: 'ATMOSPHERIC'
  }
];

export const SEO_PACK: SeoPackage = {
  description: 'In this gripping true crime documentary, we uncover the shocking case of Dr. Ramil Herrera, a board-certified transplant surgeon who operated an illegal $11 million organ trafficking syndicate in Manila. When a donor named Marisol mysteriously died from untreated complications, her sister launched a relentless investigation that exposed the entire black-market operation. Discover how law enforcement dismantled one of the largest medical crime networks in history and the chilling reality of the organ shortage that continues today.',
  keywords: [
    'Dr Ramil Herrera documentary',
    'Manila organ trafficking syndicate',
    'True crime medical mysteries',
    'Black market kidney trade exposed',
    'Investigative crime documentary 2026'
  ],
  chapters: [
    { timestamp: '00:00', title: 'The Unexplainable Incision', hookScore: '85%' },
    { timestamp: '00:09', title: 'The Trusted Surgeon\'s Secret', hookScore: '62%' },
    { timestamp: '00:22', title: 'Marisol\'s Tragic Fate', hookScore: '94%' },
    { timestamp: '00:30', title: 'The Sister\'s Investigation & SWAT Raid', hookScore: '89%' },
    { timestamp: '00:40', title: 'The Chilling Reality of the Waiting List', hookScore: '78%' }
  ]
};
