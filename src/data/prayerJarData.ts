import type { PrayerCategory, PrayerEntry } from '../types/sanctuary';

export const PRAYER_CATEGORIES: readonly PrayerCategory[] = [
  'Peace',
  'Strength',
  'Gratitude',
  'Guidance',
  'Faith',
  'Rest',
] as const;

/**
 * 60 original Christian prayers written for Smarty's Prayer Jar.
 * Each prayer is an original reflection centred on Jesus Christ and grace —
 * never fabricated Scripture quotations or prosperity guarantees.
 */
export const PRAYER_JAR_ENTRIES: readonly PrayerEntry[] = [
  // Peace (1–10)
  { id: 'p-01', number: 1, category: 'Peace', title: 'Quiet My Racing Thoughts', text: 'Lord Jesus, steady my mind when too many thoughts speak at once. Remind me that Your peace is not something I must earn, only a gift I can receive right where I sit.', scriptureRef: 'John 14:27' },
  { id: 'p-02', number: 2, category: 'Peace', title: 'Stillness Before Tomorrow', text: 'Father, I place tomorrow into Your hands tonight. You already hold every hour ahead, and Your grace will meet me when morning arrives.', scriptureRef: 'Matthew 6:34' },
  { id: 'p-03', number: 3, category: 'Peace', title: 'Unclench My Hands', text: 'Merciful God, help me loosen my grip on outcomes I cannot control. Keep my heart gentle and anchored in Your steady kindness.', scriptureRef: null },
  { id: 'p-04', number: 4, category: 'Peace', title: 'Peace in Unanswered Questions', text: 'Lord, even while answers remain out of sight, let Your nearness be louder than my uncertainty. You are faithful in the waiting.', scriptureRef: null },
  { id: 'p-05', number: 5, category: 'Peace', title: 'A Guarded Heart', text: 'Jesus, stand watch over my heart and mind today. Quiet every anxious rumor inside me with the truth of Your finished work.', scriptureRef: 'Philippians 4:6–7' },
  { id: 'p-06', number: 6, category: 'Peace', title: 'Breathe in Grace', text: 'Father, thank You that I do not have to carry every burden alone. As I pause and breathe, draw my attention back to Your gentleness.', scriptureRef: null },
  { id: 'p-07', number: 7, category: 'Peace', title: 'Softening Tension', text: 'Lord, where frustration or worry has settled into my shoulders and words, bring quiet calm. Make me slow to panic and quick to trust.', scriptureRef: null },
  { id: 'p-08', number: 8, category: 'Peace', title: 'In the Middle of Noise', text: 'Christ, be my quiet center when the day feels crowded and rushed. Let my soul remember that I am safe in Your love.', scriptureRef: 'Psalm 46:10' },
  { id: 'p-09', number: 9, category: 'Peace', title: 'Reconciled and Free', text: 'Thank You, Jesus, that through the cross I have peace with God — not fragile truce, but lasting welcome into Your family.', scriptureRef: 'Romans 5:1' },
  { id: 'p-10', number: 10, category: 'Peace', title: 'Calm for the Evening', text: 'Father, hush the noise of today’s unfinished tasks. Wrap my heart in Your mercy as the light fades.', scriptureRef: null },

  // Strength (11–20)
  { id: 'p-11', number: 11, category: 'Strength', title: 'Grace for Weak Moments', text: 'Lord Jesus, I bring You my limits honestly. Show me again that Your grace does not wait until I am strong; it meets me right inside weakness.', scriptureRef: '2 Corinthians 12:9' },
  { id: 'p-12', number: 12, category: 'Strength', title: 'One Honest Step', text: 'Father, when the road feels too long, give me just enough courage for the very next step. I do not need to see the whole map today.', scriptureRef: null },
  { id: 'p-13', number: 13, category: 'Strength', title: 'Renewed Endurance', text: 'Lord, lift what feels heavy upon my spirit today. Renew my heart as I wait patiently on You, not in frantic striving.', scriptureRef: 'Isaiah 40:31' },
  { id: 'p-14', number: 14, category: 'Strength', title: 'Courage to Be Kind', text: 'Jesus, give me the quiet strength to answer harshly spoken moments with grace, patience, and self-respect.', scriptureRef: null },
  { id: 'p-15', number: 15, category: 'Strength', title: 'Standing Firm in Truth', text: 'God of all comfort, keep my feet grounded in what You say about me — loved, forgiven, and held secure in Christ.', scriptureRef: null },
  { id: 'p-16', number: 16, category: 'Strength', title: 'When Energy Runs Low', text: 'Father, hold me up on the days when my body and heart feel thin. Carry what I cannot lift without making me feel ashamed for needing help.', scriptureRef: null },
  { id: 'p-17', number: 17, category: 'Strength', title: 'Steady Through Disappointment', text: 'Lord, when plans bend unexpectedly, steady my heart so disappointment does not steal my hope. Stay close to me here.', scriptureRef: null },
  { id: 'p-18', number: 18, category: 'Strength', title: 'Resilience Without Hardness', text: 'Jesus, make me resilient without turning my heart cold. Teach me to be brave and tender at the very same time.', scriptureRef: null },
  { id: 'p-19', number: 19, category: 'Strength', title: 'Strength to Begin Again', text: 'Merciful Father, thank You that yesterday’s stumbling does not close today’s doorway. Help me start fresh under Your grace.', scriptureRef: 'Lamentations 3:22–23' },
  { id: 'p-20', number: 20, category: 'Strength', title: 'Anchored Hope', text: 'Lord, let the joy of knowing You be my quiet anchor when circumstances shake. You never abandon Your own.', scriptureRef: 'Nehemiah 8:10' },

  // Gratitude (21–30)
  { id: 'p-21', number: 21, category: 'Gratitude', title: 'Small Mercies Today', text: 'Father, open my eyes to the quiet mercies tucked inside ordinary hours — warm light, honest laughter, breath, and a safe place to pause.', scriptureRef: null },
  { id: 'p-22', number: 22, category: 'Gratitude', title: 'Thankful for the Cross', text: 'Jesus, thank You that my standing before God rests on Your obedience and love, never on my fluctuating performance.', scriptureRef: 'Ephesians 2:8–9' },
  { id: 'p-23', number: 23, category: 'Gratitude', title: 'The Gift of Friendship', text: 'Lord, thank You for the people who reflect Your kindness and patience in real life. Bless and protect every sincere bond You have given.', scriptureRef: null },
  { id: 'p-24', number: 24, category: 'Gratitude', title: 'Grace That Stayed', text: 'Father, looking back across difficult seasons, I see Your fingerprints where I once only saw fog. Thank You for never walking away.', scriptureRef: null },
  { id: 'p-25', number: 25, category: 'Gratitude', title: 'A Thankful Heart', text: 'Lord, teach me the quiet habit of gratitude — not forcing fake smiles, simply noticing every real gift You have poured into today.', scriptureRef: '1 Thessalonians 5:18' },
  { id: 'p-26', number: 26, category: 'Gratitude', title: 'Beauty in Creation', text: 'Creator God, thank You for golden sunlight, quiet night skies, and sunflowers turning toward warmth. Thank You for making wonder part of life.', scriptureRef: null },
  { id: 'p-27', number: 27, category: 'Gratitude', title: 'Forgiveness Made New', text: 'Jesus, thank You that grace wipes away shame and calls me closer instead of pushing me out. I praise You for patient mercy.', scriptureRef: 'Romans 8:1' },
  { id: 'p-28', number: 28, category: 'Gratitude', title: 'Lessons Learned Slowly', text: 'Father, thank You for being patient with my slow growth. You never despise small beginnings or honest questions.', scriptureRef: null },
  { id: 'p-29', number: 29, category: 'Gratitude', title: 'Provisions Seen and Unseen', text: 'Lord, thank You for meeting needs I noticed and quietly shielding me from dangers I never even saw.', scriptureRef: null },
  { id: 'p-30', number: 30, category: 'Gratitude', title: 'A New Year of Grace', text: 'Father, thank You for bringing me to the threshold of a new year. Every good day ahead begins with Your faithfulness.', scriptureRef: 'Psalm 103:2' },

  // Guidance (31–40)
  { id: 'p-31', number: 31, category: 'Guidance', title: 'Wisdom Without Fear', text: 'Father, when choices feel tangled, give me calm wisdom. Let me move forward from trust rather than from panic or pressure.', scriptureRef: 'James 1:5' },
  { id: 'p-32', number: 32, category: 'Guidance', title: 'Light for This Step', text: 'Lord, shine just enough light on the path right in front of me. Help me obey faithfully today without demanding next year’s blueprint.', scriptureRef: 'Psalm 119:105' },
  { id: 'p-33', number: 33, category: 'Guidance', title: 'Discernment in Relationships', text: 'Jesus, give me gentle discernment in who I trust and how I love. Guard my heart while keeping it open to sincere grace.', scriptureRef: null },
  { id: 'p-34', number: 34, category: 'Guidance', title: 'Honest Priorities', text: 'Lord, help me tell the difference between what is truly important and what is merely urgent or loud.', scriptureRef: null },
  { id: 'p-35', number: 35, category: 'Guidance', title: 'Words Seasoned with Kindness', text: 'Father, guide my speech before I reply. Make my words truthful, steady, and gracious even in hard conversations.', scriptureRef: 'Colossians 4:6' },
  { id: 'p-36', number: 36, category: 'Guidance', title: 'Open and Closed Doors', text: 'Lord, grant me peace about both the doors You open and the doors You gently close. I trust Your goodness beyond my sight.', scriptureRef: 'Proverbs 3:5–6' },
  { id: 'p-37', number: 37, category: 'Guidance', title: 'Listening Quietly', text: 'Jesus, teach me to listen deeply — to Scripture, to wise counsel, and to the quiet promptings of Your Spirit.', scriptureRef: null },
  { id: 'p-38', number: 38, category: 'Guidance', title: 'Clarity Over Confusion', text: 'God of peace, untangle the confusion surrounding this decision. Bring clarity in Your timing and steady patience while I wait.', scriptureRef: null },
  { id: 'p-39', number: 39, category: 'Guidance', title: 'Courageous Boundaries', text: 'Lord, show me where to say yes joyfully and where to say no peacefully, remembering that healthy limits protect love.', scriptureRef: null },
  { id: 'p-40', number: 40, category: 'Guidance', title: 'Following the Good Shepherd', text: 'Jesus, keep me close to Your voice above all the competing voices of the world. Lead me beside still waters.', scriptureRef: 'Psalm 23:1–3' },

  // Faith (41–50)
  { id: 'p-41', number: 41, category: 'Faith', title: 'Rooted in Your Finished Work', text: 'Lord Jesus, deepen my roots in what You have already finished. Let my faith rest in Your righteousness, not my striving.', scriptureRef: 'Colossians 2:6–7' },
  { id: 'p-42', number: 42, category: 'Faith', title: 'Help My Unbelief', text: 'Father, I bring You both my faith and my doubts. Thank You that even honest, trembling faith is welcomed warmly by Jesus.', scriptureRef: 'Mark 9:24' },
  { id: 'p-43', number: 43, category: 'Faith', title: 'Knowing Who I Am in Christ', text: 'Lord, strip away false labels spoken by fear or comparison. Write Your truth deep inside me: I am deeply loved and adopted in Christ.', scriptureRef: 'Ephesians 1:4–5' },
  { id: 'p-44', number: 44, category: 'Faith', title: 'Trusting Beyond Feelings', text: 'Jesus, when my feelings shift like weather, anchor my faith to Your unchanging character. You remain faithful yesterday, today, and forever.', scriptureRef: 'Hebrews 13:8' },
  { id: 'p-45', number: 45, category: 'Faith', title: 'Faith in Small Things', text: 'Father, help me honor You in ordinary, unseen moments — trusting that quiet faithfulness matters deeply to Your heart.', scriptureRef: null },
  { id: 'p-46', number: 46, category: 'Faith', title: 'Near When God Feels Quiet', text: 'Lord, even when prayers feel quiet and skies seem still, hold my confidence that You are neither absent nor indifferent.', scriptureRef: null },
  { id: 'p-47', number: 47, category: 'Faith', title: 'Walking Without Shame', text: 'Thank You, Jesus, that condemnation has no final word over those who belong to You. Teach me to walk freely in grace.', scriptureRef: 'Romans 8:1' },
  { id: 'p-48', number: 48, category: 'Faith', title: 'Confidence in Prayer', text: 'Father, remind me that I approach Your throne not as a stranger begging outside, but as a beloved child welcomed home through Christ.', scriptureRef: 'Hebrews 4:16' },
  { id: 'p-49', number: 49, category: 'Faith', title: 'Hope That Does Not Fade', text: 'Lord, keep my hope tethered to Christ and eternity, so temporary valleys never convince me the story is finished.', scriptureRef: null },
  { id: 'p-50', number: 50, category: 'Faith', title: 'Living by Grace Alone', text: 'Jesus, thank You that grace is not merely the doorway into faith — it is the air I get to breathe every single day.', scriptureRef: '2 Corinthians 5:17' },

  // Rest (51–60)
  { id: 'p-51', number: 51, category: 'Rest', title: 'Permission to Pause', text: 'Lord Jesus, forgive me when I measure my worth by productivity. Invite my weary heart to sit down and rest in You.', scriptureRef: 'Matthew 11:28–30' },
  { id: 'p-52', number: 52, category: 'Rest', title: 'Laying Down Perfectionism', text: 'Father, free me from the exhausting chase to get everything flawless. Help me rest in the truth that Jesus is already enough.', scriptureRef: null },
  { id: 'p-53', number: 53, category: 'Rest', title: 'Peaceful Sleep Tonight', text: 'Lord, quiet every looping worry tonight. Guard my rest and refresh both body and spirit while I sleep.', scriptureRef: 'Psalm 4:8' },
  { id: 'p-54', number: 54, category: 'Rest', title: 'Resting From Comparison', text: 'Jesus, gently close my eyes to comparison and competition. Thank You that my path is uniquely held by Your hand.', scriptureRef: null },
  { id: 'p-55', number: 55, category: 'Rest', title: 'Sabbath for the Soul', text: 'Father, teach my spirit the rhythm of true Sabbath — stopping work so I can remember You are God and I am deeply cared for.', scriptureRef: null },
  { id: 'p-56', number: 56, category: 'Rest', title: 'Safe Beneath Your Wings', text: 'Lord, let me rest tonight feeling completely sheltered, unhurried, and known without needing to perform or pretend.', scriptureRef: 'Psalm 91:4' },
  { id: 'p-57', number: 57, category: 'Rest', title: 'Release What Remains Unfinished', text: 'Merciful God, what could not be done today I place kindly at Your feet. Tomorrow has its own grace.', scriptureRef: null },
  { id: 'p-58', number: 58, category: 'Rest', title: 'Gentle Healing for Weariness', text: 'Jesus, You understand human tiredness. Restore the quiet places of my heart that feel depleted and stretched thin.', scriptureRef: null },
  { id: 'p-59', number: 59, category: 'Rest', title: 'Calm Breathing, Quiet Trust', text: 'Father, slow down the pace inside me. Let this quiet pause remind me that love does not rush.', scriptureRef: null },
  { id: 'p-60', number: 60, category: 'Rest', title: 'Held Through the Night', text: 'Lord, keep watch over Smarty and over this new year. Until dawn breaks, let every heart be held securely in Your peace.', scriptureRef: null },
] as const;
