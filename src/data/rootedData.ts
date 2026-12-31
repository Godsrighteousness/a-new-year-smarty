import type { DevotionalDay } from '../types/sanctuary';

export interface GospelFoundation {
  id: string;
  title: string;
  scriptureRef: string;
  summary: string;
  reflection: string;
}

export const GOSPEL_FOUNDATIONS: readonly GospelFoundation[] = [
  {
    id: 'righteousness',
    title: 'Righteousness Through Christ',
    scriptureRef: '2 Corinthians 5:21',
    summary: 'Standing right with God is received as a gift in Jesus, never earned through flawless effort.',
    reflection:
      'When guilt or self-criticism whispers that you must earn your way back into God’s favor, the Gospel points outward to Christ — His faithfulness clothes believers with secure welcome.',
  },
  {
    id: 'grace',
    title: 'Grace That Saves & Sustains',
    scriptureRef: 'Ephesians 2:8–9',
    summary: 'Grace is not just the doorway into faith; it is the gentle air believers breathe every day.',
    reflection:
      'We never graduate beyond grace into stressful self-reliance. Every fresh start, every answered prayer, and every calm morning flows from God’s unearned kindness in Jesus.',
  },
  {
    id: 'finished-work',
    title: 'The Finished Work of Jesus',
    scriptureRef: 'John 19:30',
    summary: 'The cross completed real reconciliation — sufficient, steady, and never a magical formula.',
    reflection:
      'Faith in Christ is not reciting formulas for guaranteed ease, health, or wealth. It is resting whole-heartedly in the Savior who gave Himself completely to bring us home.',
  },
  {
    id: 'identity',
    title: 'Identity in Christ',
    scriptureRef: 'Ephesians 1:4–5',
    summary: 'Loved, chosen in grace, and adopted into God’s family before performance ever begins.',
    reflection:
      'Your true worth does not swing up on productive weeks and crash on exhausting days. In Christ, belonging is settled and deeply secure.',
  },
  {
    id: 'gods-love',
    title: 'God’s Unshakable Love',
    scriptureRef: 'Romans 8:38–39',
    summary: 'Nothing in hardship, uncertainty, or quiet loneliness can sever God’s love in Christ.',
    reflection:
      'God does not offer fragile, conditional affection that pulls back whenever you stumble. His steadfast love stays steady across bright seasons and heavy nights.',
  },
  {
    id: 'faith',
    title: 'Honest, Living Faith',
    scriptureRef: 'Mark 9:24 & Hebrews 11:1',
    summary: 'Faith welcomes honest questions and trembling trust, anchored in Christ’s character.',
    reflection:
      'Even small, quiet faith resting on a trustworthy Savior holds infinitely more steadiness than loud bravado resting on human willpower.',
  },
  {
    id: 'spiritual-growth',
    title: 'Unhurried Spiritual Growth',
    scriptureRef: 'Colossians 2:6–7',
    summary: 'Maturity grows naturally from staying deeply rooted in Christ, not frantic religious striving.',
    reflection:
      'Just like a sunflower deepening its roots quietly beneath the soil, steady closeness with Jesus shapes patience, wisdom, and thankfulness over time.',
  },
  {
    id: 'gods-word',
    title: 'Grounded in God’s Word',
    scriptureRef: 'Psalm 119:105 & 2 Timothy 3:16',
    summary: 'Scripture read honestly in context guides, comforts, corrects gently, and points to Christ.',
    reflection:
      'Reading passages in context protects us from fear-based distortions and keeps our hearts anchored to what God has actually revealed.',
  },
  {
    id: 'authority-context',
    title: 'Biblical Spiritual Authority in Context',
    scriptureRef: 'Ephesians 1:19–22 & James 4:7',
    summary: 'Authority belongs to the risen Christ; believers walk calmly in humble submission to Him.',
    reflection:
      'True biblical authority is never boastful, superstitious, or aggressive. It flows peacefully from belonging to Jesus, discerning truth carefully, resisting lies in humility, and trusting God’s sovereign strength.',
  },
] as const;

export const THIRTY_DAYS_DEVOTIONAL: readonly DevotionalDay[] = [
  { day: 1, title: 'Received by Grace', scriptureReference: 'Colossians 2:6–7', theme: 'Roots', reflection: 'Keep walking the same way you began with Jesus — trusting grace, not striving.' },
  { day: 2, title: 'Held Before You Speak', scriptureReference: 'Psalm 139:1–4', theme: 'Known', reflection: 'God understands your unspoken thoughts before a single sentence leaves your lips.' },
  { day: 3, title: 'No Final Condemnation', scriptureReference: 'Romans 8:1', theme: 'Freedom', reflection: 'Mercy in Christ replaces lingering shame with quiet welcome.' },
  { day: 4, title: 'Gentle Rest', scriptureReference: 'Matthew 11:28–30', theme: 'Rest', reflection: 'Bring your actual weariness to Jesus rather than pretending to be strong.' },
  { day: 5, title: 'Morning Mercies', scriptureReference: 'Lamentations 3:22–23', theme: 'Renewal', reflection: 'Yesterday’s unfinished page never drains today’s supply of compassion.' },
  { day: 6, title: 'Peace as a Gift', scriptureReference: 'John 14:27', theme: 'Peace', reflection: 'Christ gives a steadiness that circumstances cannot manufacture or easily steal.' },
  { day: 7, title: 'The Good Shepherd', scriptureReference: 'Psalm 23:1–3', theme: 'Care', reflection: 'God leads gently, restores tired souls, and never rushes His sheep.' },
  { day: 8, title: 'Loved First', scriptureReference: '1 John 4:19', theme: 'Love', reflection: 'Every act of kindness in us begins as an echo of God’s initiating love.' },
  { day: 9, title: 'Grace in Weakness', scriptureReference: '2 Corinthians 12:9', theme: 'Strength', reflection: 'Honest limits are not failures; they are places where grace shines clearly.' },
  { day: 10, title: 'Light for One Step', scriptureReference: 'Psalm 119:105', theme: 'Guidance', reflection: 'A lamp lights the next step, inviting quiet trust rather than anxious forecasting.' },
  { day: 11, title: 'Adopted into the Family', scriptureReference: 'Ephesians 1:5', theme: 'Identity', reflection: 'Belonging to God is settled through Jesus — not earned week by week.' },
  { day: 12, title: 'Generous Wisdom', scriptureReference: 'James 1:5', theme: 'Wisdom', reflection: 'Ask freely when decisions feel tangled; God never scolds an honest question.' },
  { day: 13, title: 'Near to the Brokenhearted', scriptureReference: 'Psalm 34:18', theme: 'Comfort', reflection: 'Grief and sadness never push God away; they draw His tenderness closer.' },
  { day: 14, title: 'Handing Over Worry', scriptureReference: 'Philippians 4:6–7', theme: 'Peace', reflection: 'Prayer is laying heavy things down in the presence of someone completely trustworthy.' },
  { day: 15, title: 'Created for Good Works', scriptureReference: 'Ephesians 2:10', theme: 'Purpose', reflection: 'Good works flow naturally out of grace; they are never the admission ticket.' },
  { day: 16, title: 'Quiet Thankfulness', scriptureReference: '1 Thessalonians 5:18', theme: 'Gratitude', reflection: 'Noticing real mercies anchors the mind without denying honest pain.' },
  { day: 17, title: 'Unchanging Jesus', scriptureReference: 'Hebrews 13:8', theme: 'Anchor', reflection: 'Seasons change quickly, yet the heart of Christ stays utterly reliable.' },
  { day: 18, title: 'Bold Welcome', scriptureReference: 'Hebrews 4:16', theme: 'Prayer', reflection: 'Approach God’s throne expecting mercy and timely help, never cold distance.' },
  { day: 19, title: 'Truth Sets Free', scriptureReference: 'John 8:31–32', theme: 'Truth', reflection: 'Jesus frees us from performance traps, fear, and false identities.' },
  { day: 20, title: 'Peace with God', scriptureReference: 'Romans 5:1', theme: 'Gospel', reflection: 'Through faith in Christ, peace with God is a permanent gift, not a fragile truce.' },
  { day: 21, title: 'Enough for Today', scriptureReference: 'Matthew 6:34', theme: 'Present', reflection: 'Tomorrow carries its own grace; you only need to live inside today.' },
  { day: 22, title: 'A Gentle Tongue', scriptureReference: 'Colossians 4:6', theme: 'Kindness', reflection: 'Let patience and grace shape how you speak — including how you speak to yourself.' },
  { day: 23, title: 'Waiting with Hope', scriptureReference: 'Isaiah 40:31', theme: 'Hope', reflection: 'Quiet waiting on God rebuilds what hurried striving wears down.' },
  { day: 24, title: 'Safe Sleep', scriptureReference: 'Psalm 4:8', theme: 'Rest', reflection: 'Resting tonight is an act of trusting that God runs the universe without your vigilance.' },
  { day: 25, title: 'New Creation', scriptureReference: '2 Corinthians 5:17', theme: 'Identity', reflection: 'In Christ, the past no longer writes the final chapter of your story.' },
  { day: 26, title: 'Honest Faith', scriptureReference: 'Mark 9:24', theme: 'Faith', reflection: 'Even trembling, honest faith is welcomed warmly into Jesus’ presence.' },
  { day: 27, title: 'Stillness Before God', scriptureReference: 'Psalm 46:10', theme: 'Stillness', reflection: 'Release control for a few quiet minutes and remember God is steady.' },
  { day: 28, title: 'Remembering His Benefits', scriptureReference: 'Psalm 103:2', theme: 'Gratitude', reflection: 'Slow down and recall three specific moments of mercy from this past month.' },
  { day: 29, title: 'Trust Beyond Sight', scriptureReference: 'Proverbs 3:5–6', theme: 'Trust', reflection: 'Leaning on God does not ignore wisdom; it simply refuses to worship panic.' },
  { day: 30, title: 'Steadfast Joy Ahead', scriptureReference: 'Nehemiah 8:10', theme: 'Joy', reflection: 'Carry forward the quiet confidence that God’s grace goes ahead of you into every season.' },
] as const;
