import type { DeclarationChapter, PromiseOfGodEntry } from '../types/sanctuary';

/* ==========================================================================
   Declaration Book — Content Phase 1 (Approved 7-Topic + Promises Structure)
   - Accurate NKJV Scripture references only — zero invented verbatim verse text.
   - Zero fabricated Apostle Ankit Sajwan quotations.
   - Clear biblical guardrails for Health, Protection, Favour & Finances.
   ========================================================================== */

export const DECLARATION_BOOK_HEADER = {
  heading: 'WE DECLARE BECAUSE GOD HAS ALREADY SPOKEN',
  statement:
    'Declaration is not saying something repeatedly until it happens. It is agreeing with what God has already said until His Word becomes the dominant reality in your heart.',
} as const;

export const DECLARATION_CHAPTERS: readonly DeclarationChapter[] = [
  {
    id: 'decl-begin-day',
    chapterNumber: 1,
    chapterTitle: 'Declaration to Begin the Day',
    themeTags: ['Grace', 'Rooted in Christ', 'Mercy'],
    openingPrayerLines: [
      'Father, thank You for the gift of a new morning and fresh mercy in Jesus.',
      'Steady my mind before the noise of today begins, and root me in Your grace.',
      'Guide my words, choices, and energy to honour You peacefully today.',
    ],
    scriptureReference: 'Lamentations 3:22–23; Colossians 2:6–7',
    translation: 'NKJV',
    supportingReferences: ['Ephesians 2:8–9', 'Psalm 118:24'],
    contextExplanation:
      'Lamentations 3:22–23 was written in deep grief, anchoring hope in the Lord’s faithful mercies rather than easy circumstances. Colossians 2:6–7 reminds believers to walk each ordinary day the same way we received Christ — by grace, rooted in Him, and thankful.',
    declarations: [
      'I begin this day grounded in Jesus’ finished work — welcomed by grace, not scrambling to earn worth.',
      'God’s mercies meet me freshly this morning, even if yesterday felt imperfect or tiring.',
      'I am rooted in Christ and growing steadily at His pace, not rushing under anxious comparison.',
      'I choose gratitude, honesty, and quiet faithfulness in both small and important responsibilities today.',
      'By God’s grace, my thoughts and words today will reflect kindness, wisdom, and steady peace.',
    ],
    personalNote:
      'Smarty, may every morning start softly — knowing you are deeply loved by Jesus before a single task is checked off.',
  },
  {
    id: 'decl-health-life',
    chapterNumber: 2,
    chapterTitle: 'Declaration for Divine Health and Life',
    themeTags: ['Strength', 'Stewardship', 'Trust'],
    openingPrayerLines: [
      'Lord, thank You for the breath in my lungs and the life You have entrusted to me.',
      'Grant me strength, calm sleep, and wise habits to care thoughtfully for my body.',
      'Meet me with comfort and peace on days when I feel tired or unwell.',
    ],
    scriptureReference: 'Proverbs 3:7–8; 2 Corinthians 12:9',
    translation: 'NKJV',
    supportingReferences: ['Psalm 127:2', '1 Corinthians 6:19–20'],
    contextExplanation:
      'Scripture connects humble reverence for God and wise living with bodily well-being (Proverbs 3), while Paul reminds us in 2 Corinthians 12:9 that Christ’s grace sustains believers honestly inside real human weakness and limits.',
    guardrailNote:
      'Biblical note: These declarations encourage trust in God, prayer, gratitude, rest, and responsible self-care. They do not guarantee instant or unconditional physical healing, and prayer never replaces wise medical attention or treatment.',
    declarations: [
      'I thank God for the life and breath He gives me today, and I entrust my body to His faithful care.',
      'I will honour the body God gave me with nourishment, hydration, movement, rest, and sensible medical care when needed.',
      'When my energy runs low, Christ’s grace sustains me honestly without forcing me to pretend I am tireless.',
      'I choose calm rhythms over burnout, trusting that rest is part of wise faithfulness.',
      'In every season of health or weakness, my life and future remain securely held in Jesus’ hands.',
    ],
    personalNote:
      'Please keep being gentle with your body, Smarty — drink water, eat properly, rest well, and never hesitate to seek help when you need it.',
  },
  {
    id: 'decl-protection',
    chapterNumber: 3,
    chapterTitle: 'Divine Protection',
    themeTags: ['Spiritual Authority', 'Endurance', 'Refuge'],
    openingPrayerLines: [
      'Father, You are my refuge and strength when uncertainty surrounds me.',
      'Guard my heart, mind, and steps with discernment, wisdom, and Your steady presence.',
      'Keep me anchored in Christ’s victory rather than reacting out of fear.',
    ],
    scriptureReference: 'Psalm 91:1–2; Ephesians 1:19–22',
    translation: 'NKJV',
    supportingReferences: ['John 16:33', 'James 4:7', '2 Thessalonians 3:3'],
    contextExplanation:
      'Psalm 91 calls believers to dwell thoughtfully under the Lord’s shelter, while Ephesians 1:19–22 points directly to Jesus’ risen authority above every power. John 16:33 keeps us honest: believers still face trouble in this world, yet Christ remains our steady refuge and overcomer.',
    guardrailNote:
      'Biblical note: Trusting God’s protection does not promise that believers will never experience hardship, loss, or trials. It anchors us in God’s abiding care, spiritual endurance, and ultimate hope in Christ.',
    declarations: [
      'Because I belong to the risen Jesus Christ, I walk in humble confidence under His care rather than fear.',
      'Even when hard days or unexpected challenges arrive, God remains my steady refuge and never abandons me.',
      'I submit my mind and choices to God’s Word, asking for discernment and quiet spiritual endurance.',
      'No anxious headline, setback, or spiritual pressure has authority over my identity in Christ.',
      'The Lord strengthens my heart to endure trials with dignity, wisdom, and unbroken peace in Jesus.',
    ],
    personalNote:
      'True spiritual authority in Christ is always calm, grounded, and humble — never loud or fearful.',
  },
  {
    id: 'decl-favour',
    chapterNumber: 4,
    chapterTitle: 'Divine Favour',
    themeTags: ['Grace', 'Wisdom', 'Character'],
    openingPrayerLines: [
      'Lord, shape my character so that grace, honesty, and humility define how I treat others.',
      'Grant me wisdom in my relationships, studies, work, and open doors ahead.',
      'Help me walk through every opportunity with integrity and gratitude.',
    ],
    scriptureReference: 'Proverbs 3:3–4; Luke 2:52',
    translation: 'NKJV',
    supportingReferences: ['Colossians 3:23–24', 'James 1:5'],
    contextExplanation:
      'In Proverbs 3:3–4, favour with God and people grows alongside steadfast mercy and truth. Luke 2:52 notes that Jesus Himself grew in wisdom, stature, and favour — reminding us that grace works through patience, character, and faithful daily conduct.',
    guardrailNote:
      'Biblical note: Favour speaks of God’s grace, wisdom, healthy relationships, and meaningful opportunities — not a guarantee of automatic promotion, praise, or specific material outcomes.',
    declarations: [
      'I walk in God’s grace today, seeking mercy, truthfulness, and humility in how I speak and serve.',
      'I ask the Lord for wisdom in every conversation, relationship, and decision placed before me.',
      'My work and character honour Christ first, whether or not anyone notices or applauds in the moment.',
      'I remain open-hearted and grateful for the good doors, mentors, and steady relationships God provides.',
      'My deepest favour is already settled in Christ — being known, forgiven, and loved by the Father.',
    ],
    personalNote:
      'The kindness and integrity you show to the people around you already reflect real grace, Smarty.',
  },
  {
    id: 'decl-love-word',
    chapterNumber: 5,
    chapterTitle: 'Deep Love for the Word',
    themeTags: ['Righteousness', 'No Condemnation', 'Truth'],
    openingPrayerLines: [
      'Lord Jesus, open my eyes to understand Scripture faithfully and honestly in context.',
      'Silence guilt and shame with the true Gospel of righteousness and grace.',
      'Make Your Word a warm lamp I genuinely delight to read and obey.',
    ],
    scriptureReference: '2 Corinthians 5:21; Romans 8:1; Psalm 119:105',
    translation: 'NKJV',
    supportingReferences: ['2 Timothy 2:15', 'Psalm 1:2–3'],
    contextExplanation:
      'Scripture reveals the finished Gospel: Christ made believers righteous by faith (2 Corinthians 5:21), removing condemnation for those in Him (Romans 8:1). Reading the Word with grace transforms it from a heavy rulebook into living wisdom that guides every step (Psalm 119:105).',
    declarations: [
      'Because of Jesus’ finished work, I stand right with God by grace through faith — free from condemnation.',
      'I come to the Bible with curiosity and gratitude, not fear or legalistic pressure to perform.',
      'I desire to understand every passage in its true biblical context so truth shapes my heart clearly.',
      'When regret whispers shame, God’s Word reminds me that mercy meets honesty and leads me forward.',
      'Like a tree planted near steady water, my heart grows resilient as I linger thoughtfully in Scripture.',
    ],
    personalNote:
      'Even a few quiet, sincere verses read with an open heart matter far more than rushing through whole chapters.',
  },
  {
    id: 'decl-before-bed',
    chapterNumber: 6,
    chapterTitle: 'Before Going to Bed',
    themeTags: ['Peace', 'God’s Love', 'Rest'],
    openingPrayerLines: [
      'Father, thank You for carrying me through today — both the wins and the unfinished pieces.',
      'I lay down every anxious loop, regret, and tomorrow’s worry into Your hands.',
      'Guard my rest tonight and wrap my heart in Your unbreakable love.',
    ],
    scriptureReference: 'Philippians 4:6–7; Romans 8:38–39',
    translation: 'NKJV',
    supportingReferences: ['Psalm 4:8', 'Matthew 11:28–30'],
    contextExplanation:
      'Paul writes Philippians 4:6–7 from real confinement, showing that peace guards our minds when we hand honest concerns to God with thanksgiving. Romans 8:38–39 closes the great chapter on life in the Spirit by affirming nothing can sever God’s love in Christ.',
    declarations: [
      'I release tonight everything I could not fix or finish; my worth never depended on a perfect day.',
      'I hand my honest worries into prayer and receive the peace of Christ over my mind and emotions.',
      'Nothing in my failures, fears, or moods can separate me from the love of God in Christ Jesus.',
      'I forgive gently where my heart felt strained today and leave tomorrow’s weight for tomorrow’s grace.',
      'I can lie down and rest in safety, trusting God watches kindly over my sleep and my family.',
    ],
    personalNote:
      'Set the invisible weight down tonight, Smarty. Tomorrow arrives completely clean with fresh mercy.',
  },
  {
    id: 'decl-financial-blessing',
    chapterNumber: 7,
    chapterTitle: 'Financial Blessing',
    themeTags: ['Provision', 'Stewardship', 'Contentment'],
    openingPrayerLines: [
      'Lord, thank You as the faithful Provider of every good gift in my life.',
      'Teach me wisdom, diligence, honesty, and calm discernment in managing what You entrust to me.',
      'Guard my heart from anxiety and greed, and grow generous contentment inside me.',
    ],
    scriptureReference: 'Philippians 4:11–13, 19; Proverbs 16:3',
    translation: 'NKJV',
    supportingReferences: ['Proverbs 21:5', '1 Timothy 6:6–8', '2 Corinthians 9:6–8'],
    contextExplanation:
      'Philippians 4:19 was written to a generous church that had sacrificed to support Paul’s ministry — directly alongside verses about learning contentment in both plenty and need (vv. 11–13). Together with Proverbs, Scripture frames financial blessing as God’s faithful provision joined with diligence, integrity, planning, stewardship, generosity, and peace.',
    guardrailNote:
      'Biblical note: These declarations celebrate God’s faithfulness, wise work, honest stewardship, generosity, and contentment. They do not promise guaranteed wealth, sudden windfalls, or unconditional financial success.',
    declarations: [
      'I trust God as my steady Provider, practicing calm contentment rather than living in financial panic.',
      'I commit my work, career planning, and daily responsibilities to the Lord with honesty and diligence.',
      'I steward the money entrusted to me thoughtfully — saving wisely, spending sensibly, and honouring commitments.',
      'I keep a generous, compassionate heart toward my family and those in need without losing healthy boundaries.',
      'Whether in seasons of abundance or tighter budgets, my security rests in Jesus Christ rather than bank balances.',
    ],
    personalNote:
      'I deeply admire how thoughtfully and responsibly you handle your own expenses and care for your family, Smarty.',
  },
] as const;

/* ==========================================================================
   Separate 8th Collection — PROMISES OF GOD (Scripture Reading Library)
   NOT another declaration chapter. Clearly distinguishes universal promises
   in Christ from covenant / contextual promises addressed to specific people
   or historical moments. NKJV references only — zero invented verse wording.
   ========================================================================== */

export const PROMISES_OF_GOD_INTRO = {
  eyebrow: 'Scripture Reading Library · Collection VIII',
  title: 'Promises of God',
  description:
    'A calm Scripture reading companion (not a declaration chapter). Every reference is labelled NKJV without inventing verbatim text, and carefully distinguishes universal promises in Christ from promises originally addressed to particular people or historical situations.',
} as const;

export const PROMISES_OF_GOD_LIBRARY: readonly PromiseOfGodEntry[] = [
  {
    id: 'prom-eternal-life',
    title: 'Salvation & Eternal Life in Christ',
    category: 'Grace & Identity',
    scriptureReference: 'John 3:16; Romans 8:1',
    translation: 'NKJV',
    scope: 'universal',
    scopeLabel: 'Universal promise in Christ',
    contextExplanation:
      'Spoken directly about God’s love for the world and the verdict of no condemnation for everyone united to Jesus by faith.',
    howToReadWisely:
      'Anchor your assurance here: forgiveness and welcome with God rest entirely on Christ’s finished work.',
  },
  {
    id: 'prom-presence',
    title: 'Christ’s Abiding Presence',
    category: 'Comfort & Companionship',
    scriptureReference: 'Matthew 28:20; Hebrews 13:5',
    translation: 'NKJV',
    scope: 'universal',
    scopeLabel: 'Universal promise in Christ',
    contextExplanation:
      'Matthew 28:20 accompanies Jesus’ commission to His disciples across every generation; Hebrews 13:5 applies God’s faithfulness directly to believers resisting anxiety over money and security.',
    howToReadWisely:
      'Read this on lonely or uncertain days as assurance of God’s presence — not as freedom from every difficult season.',
  },
  {
    id: 'prom-wisdom',
    title: 'Generous Wisdom When We Ask',
    category: 'Guidance',
    scriptureReference: 'James 1:5',
    translation: 'NKJV',
    scope: 'universal',
    scopeLabel: 'Universal promise in Christ',
    contextExplanation:
      'Addressed directly to believers navigating trials who lack clarity on how to respond faithfully.',
    howToReadWisely:
      'God promises wisdom for faithful living and character — often delivered patiently through Scripture, prayer, and wise counsel.',
  },
  {
    id: 'prom-peace',
    title: 'Peace Guarding Heart and Mind',
    category: 'Peace',
    scriptureReference: 'Philippians 4:6–7',
    translation: 'NKJV',
    scope: 'universal',
    scopeLabel: 'Universal promise in Christ',
    contextExplanation:
      'Paul invites anxious believers in Philippi to pray honestly with thanksgiving, noting God’s peace guards the heart beyond human understanding.',
    howToReadWisely:
      'Expect steady guarding peace inside prayerful trust, even while real decisions or hard circumstances still require work.',
  },
  {
    id: 'prom-strength-grace',
    title: 'Sufficient Grace Inside Weakness',
    category: 'Strength & Rest',
    scriptureReference: '2 Corinthians 12:9',
    translation: 'NKJV',
    scope: 'universal',
    scopeLabel: 'Universal promise in Christ',
    contextExplanation:
      'Originally spoken to Paul after praying three times for a painful thorn to be removed; God chose sustaining grace over immediate removal.',
    howToReadWisely:
      'A wonderful reminder that unanswered prayers for instant relief never mean God’s grace has failed you.',
  },
  {
    id: 'prom-jeremiah-exile',
    title: 'Plans for Hope & a Future',
    category: 'Historical Context',
    scriptureReference: 'Jeremiah 29:10–14',
    translation: 'NKJV',
    scope: 'contextual',
    scopeLabel: 'Covenant / contextual promise',
    contextExplanation:
      'Specifically spoken to Jewish exiles in Babylon promising restoration after seventy years of captivity — not an instant guarantee of effortless personal comfort next week.',
    howToReadWisely:
      'Still reveals God’s faithful character: He remembers His people, hears wholehearted prayer, and restores in His wise timing.',
  },
  {
    id: 'prom-isaiah-41',
    title: 'Upheld Through Fear & Transition',
    category: 'Historical Context',
    scriptureReference: 'Isaiah 41:10',
    translation: 'NKJV',
    scope: 'contextual',
    scopeLabel: 'Covenant / contextual promise',
    contextExplanation:
      'Addressed directly to covenant Israel facing imperial upheaval and exile anxiety, assuring them of God’s faithful hand.',
    howToReadWisely:
      'For Christians united to Christ, this echoes God’s unchanging faithfulness — steadying courage without promising zero trials.',
  },
  {
    id: 'prom-joshua-courage',
    title: 'Courage for Assigned Steps',
    category: 'Historical Context',
    scriptureReference: 'Joshua 1:9',
    translation: 'NKJV',
    scope: 'contextual',
    scopeLabel: 'Covenant / contextual promise',
    contextExplanation:
      'Spoken specifically to Joshua as he took leadership of Israel entering Canaan.',
    howToReadWisely:
      'Do not turn it into a promise that every business or personal venture must succeed; read it as encouragement to obey God courageously because He walks with His people.',
  },
  {
    id: 'prom-provision-generosity',
    title: 'Faithful Care & Daily Needs',
    category: 'Provision',
    scriptureReference: 'Matthew 6:31–33; Philippians 4:19',
    translation: 'NKJV',
    scope: 'contextual',
    scopeLabel: 'Kingdom principle & letter context',
    contextExplanation:
      'Jesus teaches freedom from frantic anxiety when seeking God’s kingdom first; Paul reassures the generous Philippian church that God supplies real needs in Christ.',
    howToReadWisely:
      'Honours trust, contentment, honest work, and generosity — never turning God’s faithfulness into a luxury-wealth guarantee.',
  },
  {
    id: 'prom-unbreakable-love',
    title: 'Inseparable Love of God',
    category: 'Grace & Identity',
    scriptureReference: 'Romans 8:38–39',
    translation: 'NKJV',
    scope: 'universal',
    scopeLabel: 'Universal promise in Christ',
    contextExplanation:
      'Paul names suffering, fear, spiritual powers, present troubles, and future unknowns, affirming none can sever God’s love in Christ Jesus.',
    howToReadWisely:
      'Rest completely here — your belonging in Jesus is held far more securely than your strongest or weakest day.',
  },
] as const;
