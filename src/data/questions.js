export const DIMENSIONS = [
  {
    id: 'socialEnergy',
    name: 'Social Energy',
    description: 'How you recharge your mental battery and engage with the world around you.',
    poles: [
      {
        key: 'spark',
        label: 'Spark',
        code: 'SK',
        summary: 'Energized by interaction, shared momentum, and lively experiences.',
      },
      {
        key: 'still',
        label: 'Still',
        code: 'SL',
        summary: 'Energized by quiet reflection, depth, and unhurried personal space.',
      },
    ],
  },
  {
    id: 'decisionStyle',
    name: 'Decision Style',
    description: 'What weighs most heavily when you evaluate choices and trade-offs.',
    poles: [
      {
        key: 'heart',
        label: 'Heart',
        code: 'HT',
        summary: 'Guided by empathy, human impact, and deeply held personal values.',
      },
      {
        key: 'logic',
        label: 'Logic',
        code: 'LG',
        summary: 'Guided by clarity, objective analysis, and structured reasoning.',
      },
    ],
  },
  {
    id: 'approachToLife',
    name: 'Approach to Life',
    description: 'How you navigate schedules, commitments, and unfolding opportunities.',
    poles: [
      {
        key: 'explore',
        label: 'Explore',
        code: 'EX',
        summary: 'Thrives on curiosity, adaptability, and open-ended possibilities.',
      },
      {
        key: 'plan',
        label: 'Plan',
        code: 'PL',
        summary: 'Thrives on clear direction, thoughtful preparation, and dependable structure.',
      },
    ],
  },
  {
    id: 'attentionStyle',
    name: 'Attention Style',
    description: 'Where your mind naturally zooms first when absorbing new information.',
    poles: [
      {
        key: 'vision',
        label: 'Vision',
        code: 'VN',
        summary: 'Drawn to big-picture patterns, future concepts, and imaginative leaps.',
      },
      {
        key: 'detail',
        label: 'Detail',
        code: 'DT',
        summary: 'Drawn to concrete facts, practical specifics, and observable reality.',
      },
    ],
  },
];

// 16 balanced questions: 4 per dimension, interleaved for an engaging flow.
export const QUESTIONS = [
  {
    id: 'q1',
    dimension: 'socialEnergy',
    prompt: 'After a demanding week, what genuinely restores your energy?',
    context: 'Think about the feeling you crave on a Friday evening.',
    options: [
      {
        id: 'q1_a',
        trait: 'spark',
        title: 'Gathering with people',
        description: 'A lively dinner, spontaneous hangout, or shared activity that keeps the momentum going.',
        icon: 'Users',
      },
      {
        id: 'q1_b',
        trait: 'still',
        title: 'Uninterrupted quiet time',
        description: 'A calm evening solo with music, reading, or space to let your thoughts settle.',
        icon: 'Moon',
      },
    ],
  },
  {
    id: 'q2',
    dimension: 'decisionStyle',
    prompt: 'When a close friend asks for advice on a tough choice, where do you start?',
    context: 'Notice your first instinct before giving feedback.',
    options: [
      {
        id: 'q2_a',
        trait: 'heart',
        title: 'How they feel about each path',
        description: 'Tune into their emotional reality, personal values, and what will bring them peace.',
        icon: 'Heart',
      },
      {
        id: 'q2_b',
        trait: 'logic',
        title: 'The pros, cons, and likely outcomes',
        description: 'Map out the facts objectively to help them spot the smartest, cleanest move.',
        icon: 'Scale',
      },
    ],
  },
  {
    id: 'q3',
    dimension: 'approachToLife',
    prompt: 'You have an entire free Saturday in a city you have never visited. What sounds best?',
    context: 'Imagine stepping out of your door in the morning.',
    options: [
      {
        id: 'q3_a',
        trait: 'explore',
        title: 'Follow curiosity wherever it leads',
        description: 'Wander intriguing streets, ask locals for hidden gems, and improvise the day.',
        icon: 'Compass',
      },
      {
        id: 'q3_b',
        trait: 'plan',
        title: 'Follow a curated route',
        description: 'Hit the top spots in a smart sequence so nothing great gets missed.',
        icon: 'Map',
      },
    ],
  },
  {
    id: 'q4',
    dimension: 'attentionStyle',
    prompt: 'When someone pitches a bold new idea to you, what captures your attention first?',
    context: 'Observe what your mind naturally latches onto.',
    options: [
      {
        id: 'q4_a',
        trait: 'vision',
        title: 'What it could evolve into',
        description: 'The overarching concept, hidden connections, and long-range potential.',
        icon: 'Sparkles',
      },
      {
        id: 'q4_b',
        trait: 'detail',
        title: 'How it would actually work',
        description: 'The concrete steps, real-world constraints, and tangible execution.',
        icon: 'Layers',
      },
    ],
  },
  {
    id: 'q5',
    dimension: 'socialEnergy',
    prompt: 'In a collaborative workshop or brainstorm, how do your best ideas usually emerge?',
    context: 'Reflect on how you process thoughts in real time.',
    options: [
      {
        id: 'q5_a',
        trait: 'spark',
        title: 'Thinking out loud with others',
        description: 'Bouncing thoughts back and forth sparks new angles I would not find alone.',
        icon: 'MessageCircle',
      },
      {
        id: 'q5_b',
        trait: 'still',
        title: 'Marinating quietly first',
        description: 'Listening, reflecting internally, and sharing once the thought feels complete.',
        icon: 'Feather',
      },
    ],
  },
  {
    id: 'q6',
    dimension: 'decisionStyle',
    prompt: 'Two qualified candidates apply for the same team role. What tips the balance for you?',
    context: 'Both meet the baseline requirements.',
    options: [
      {
        id: 'q6_a',
        trait: 'heart',
        title: 'Team harmony and shared spirit',
        description: 'Who elevates morale, builds trust, and aligns naturally with the group culture.',
        icon: 'Smile',
      },
      {
        id: 'q6_b',
        trait: 'logic',
        title: 'Measurable track record and skill fit',
        description: 'Who demonstrates stronger problem-solving rigor and clearer output metrics.',
        icon: 'BarChart3',
      },
    ],
  },
  {
    id: 'q7',
    dimension: 'approachToLife',
    prompt: 'Midway through a project, an unexpected opportunity shifts the direction. How do you react?',
    context: 'Think of your honest gut reaction.',
    options: [
      {
        id: 'q7_a',
        trait: 'explore',
        title: 'Excited to pivot and experiment',
        description: 'Adapting on the fly keeps work fresh and often leads somewhere better.',
        icon: 'Shuffle',
      },
      {
        id: 'q7_b',
        trait: 'plan',
        title: 'Keen to protect the original roadmap',
        description: 'Staying anchored to clear milestones prevents scope creep and finishes strong.',
        icon: 'CheckSquare',
      },
    ],
  },
  {
    id: 'q8',
    dimension: 'attentionStyle',
    prompt: 'When learning a complex new skill, which style helps it click fastest?',
    context: 'Consider tutorials, workshops, or books.',
    options: [
      {
        id: 'q8_a',
        trait: 'vision',
        title: 'Grasping the big mental model first',
        description: 'Understanding why the system exists and how core concepts relate before practicing.',
        icon: 'Orbit',
      },
      {
        id: 'q8_b',
        trait: 'detail',
        title: 'Hands-on step-by-step examples',
        description: 'Walking through real, concrete exercises until every piece makes practical sense.',
        icon: 'Wrench',
      },
    ],
  },
  {
    id: 'q9',
    dimension: 'socialEnergy',
    prompt: 'You arrive at an event where you only know one person. What feels most natural?',
    context: 'Picture the first twenty minutes in the room.',
    options: [
      {
        id: 'q9_a',
        trait: 'spark',
        title: 'Circulate and strike up conversations',
        description: 'Meeting unfamiliar people feels stimulating and full of interesting stories.',
        icon: 'Zap',
      },
      {
        id: 'q9_b',
        trait: 'still',
        title: 'Anchor into one meaningful chat',
        description: 'Connecting deeply with one or two people beats working the entire room.',
        icon: 'Coffee',
      },
    ],
  },
  {
    id: 'q10',
    dimension: 'decisionStyle',
    prompt: 'During a tense disagreement, what matters most to resolve it well?',
    context: 'Think about how you want the conversation to land.',
    options: [
      {
        id: 'q10_a',
        trait: 'heart',
        title: 'Everyone feels heard and respected',
        description: 'Preserving care and mutual understanding creates lasting resolution.',
        icon: 'HandHeart',
      },
      {
        id: 'q10_b',
        trait: 'logic',
        title: 'The reasoning is fair and sound',
        description: 'Separating facts from friction reveals the most accurate solution.',
        icon: 'Cpu',
      },
    ],
  },
  {
    id: 'q11',
    dimension: 'approachToLife',
    prompt: 'How do you feel about your calendar when a new week begins?',
    context: 'Consider your ideal rhythm across Monday to Friday.',
    options: [
      {
        id: 'q11_a',
        trait: 'explore',
        title: 'Open blocks leave room to breathe',
        description: 'I do my best work when I can follow energy and shift priorities organically.',
        icon: 'Wind',
      },
      {
        id: 'q11_b',
        trait: 'plan',
        title: 'Structured blocks bring calm focus',
        description: 'Knowing what happens and when frees my mind from constant micro-decisions.',
        icon: 'Calendar',
      },
    ],
  },
  {
    id: 'q12',
    dimension: 'attentionStyle',
    prompt: 'When you recall a memorable trip, what stays vivid in your mind?',
    context: 'Notice the texture of your memories.',
    options: [
      {
        id: 'q12_a',
        trait: 'vision',
        title: 'The atmosphere and meaning',
        description: 'The mood of the place, overarching themes, and how the journey changed my outlook.',
        icon: 'Sun',
      },
      {
        id: 'q12_b',
        trait: 'detail',
        title: 'Specific sights, flavors, and moments',
        description: 'Exact street corners, textures, conversations, and crisp sensory details.',
        icon: 'Camera',
      },
    ],
  },
  {
    id: 'q13',
    dimension: 'socialEnergy',
    prompt: 'Which daily rhythm keeps you performing at your creative peak?',
    context: 'Think about your favorite productive streak.',
    options: [
      {
        id: 'q13_a',
        trait: 'spark',
        title: 'Dynamic spaces with gentle buzz',
        description: 'Co-working energy, lively teams, and frequent check-ins keep my spark alive.',
        icon: 'Flame',
      },
      {
        id: 'q13_b',
        trait: 'still',
        title: 'Protected pockets of solitude',
        description: 'Deep, uninterrupted focus in a quiet setting lets my clearest work surface.',
        icon: 'Headphones',
      },
    ],
  },
  {
    id: 'q14',
    dimension: 'decisionStyle',
    prompt: 'When evaluating a creative work—like a film, product, or presentation—what persuades you?',
    context: 'What turns something good into something unforgettable?',
    options: [
      {
        id: 'q14_a',
        trait: 'heart',
        title: 'Emotional resonance and authenticity',
        description: 'It moves people, carries genuine intention, and feels deeply human.',
        icon: 'Sparkle',
      },
      {
        id: 'q14_b',
        trait: 'logic',
        title: 'Sharp coherence and craftsmanship',
        description: 'Every piece fits together cleanly, holds up to scrutiny, and makes total sense.',
        icon: 'Sliders',
      },
    ],
  },
  {
    id: 'q15',
    dimension: 'approachToLife',
    prompt: 'When packing or preparing for a deadline, what is your natural rhythm?',
    context: 'Be honest about your most natural cadence.',
    options: [
      {
        id: 'q15_a',
        trait: 'explore',
        title: 'Sprint with fresh momentum near the moment',
        description: 'Loose beginnings give me room to discover better ideas before locking in.',
        icon: 'Rocket',
      },
      {
        id: 'q15_b',
        trait: 'plan',
        title: 'Prepare steadily well ahead of time',
        description: 'Early checkpoints and checklists let me finish calmly without last-minute rush.',
        icon: 'ShieldCheck',
      },
    ],
  },
  {
    id: 'q16',
    dimension: 'attentionStyle',
    prompt: 'If you are describing a challenge to a teammate, how do you frame it?',
    context: 'Choose the explanation style that feels second nature.',
    options: [
      {
        id: 'q16_a',
        trait: 'vision',
        title: 'Paint the overarching pattern',
        description: 'Connect the dots, use metaphors, and highlight where the whole system is heading.',
        icon: 'Eye',
      },
      {
        id: 'q16_b',
        trait: 'detail',
        title: 'Walk through the exact evidence',
        description: 'Share specific observations, timelines, and concrete facts right in front of us.',
        icon: 'ListChecks',
      },
    ],
  },
];
