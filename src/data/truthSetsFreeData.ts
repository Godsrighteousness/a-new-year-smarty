/* ==========================================================================
   "Truth Sets Us Free" — Gospel Truth vs. Heavy Lies
   Anchored in John 8:31–32 with contextual biblical grounding.
   ========================================================================== */

export interface TruthPair {
  id: string;
  theme: string;
  lie: string;
  scriptureRef: string;
  truth: string;
  context: string;
  personalLine: string;
}

export const TRUTH_PAIRS: readonly TruthPair[] = [
  {
    id: 'tr-worth',
    theme: 'Worth & Performance',
    lie: '“I am only valuable when I am productive and getting everything right.”',
    scriptureRef: 'Ephesians 2:8–10',
    truth: 'My standing and worth before God are rooted in grace through Christ — never bought by flawless daily output.',
    context: 'Paul states unmistakably that salvation is God’s gift, not human boasting, before describing believers as His crafted handiwork in Jesus.',
    personalLine: 'Smarty, your value never shrinks on a tired afternoon when you simply needed rest.',
  },
  {
    id: 'tr-shame',
    theme: 'Regret & Shame',
    lie: '“Because I stumbled, God is disappointed and distant from me.”',
    scriptureRef: 'Romans 8:1',
    truth: 'In Christ Jesus there is no final condemnation. Mercy invites me closer into honest growth, never out into shame.',
    context: 'Romans 8 opens directly after honest weakness in chapter 7, proclaiming God’s liberating verdict secured through Christ.',
    personalLine: 'You are always allowed to begin again cleanly without dragging yesterday behind you.',
  },
  {
    id: 'tr-comparison',
    theme: 'Comparison & Timelines',
    lie: '“Everyone else is ahead of me; I am falling behind in life.”',
    scriptureRef: 'Galatians 6:4',
    truth: 'God assigns each person a unique path, pace and season. Faithful growth inside my own lane matters far more than copying someone else’s clock.',
    context: 'Paul steers believers away from rivalry and measuring themselves by others, encouraging thoughtful honesty about their own walk.',
    personalLine: 'You are right on time inside your own story, Smarty. Keep watering your roots gently.',
  },
  {
    id: 'tr-fear',
    theme: 'Fear & Control',
    lie: '“If I stop worrying, everything around me will fall apart.”',
    scriptureRef: 'Philippians 4:6–7',
    truth: 'Worrying never keeps tomorrow safe; honest prayer places real burdens into God’s far wiser, steadier hands.',
    context: 'Paul writes from confinement, inviting believers to trade looping anxiety for prayerful trust under God’s guarding peace.',
    personalLine: 'Please let your shoulders drop tonight — you don’t have to hold up the whole sky alone.',
  },
  {
    id: 'tr-righteousness',
    theme: 'Righteousness in Christ',
    lie: '“I have to earn my way back to God before I deserve to pray.”',
    scriptureRef: '2 Corinthians 5:21 & Hebrews 4:16',
    truth: 'Through Jesus, righteousness is a gift received by faith — welcoming me warmly to pray for mercy and timely help right now.',
    context: 'The finished work of the cross removes the barrier of guilt so believers approach God’s throne confidently as beloved children.',
    personalLine: 'Never hesitate to bring messy, honest prayers straight to Jesus.',
  },
  {
    id: 'tr-authority',
    theme: 'Peaceful Spiritual Authority',
    lie: '“Spiritual victory depends on shouting loud formulas to force outcomes.”',
    scriptureRef: 'Ephesians 1:19–22 & James 4:7',
    truth: 'True biblical authority belongs to the risen Jesus; believers walk calmly in humble trust, truth and discerning obedience — never superstition.',
    context: 'Scripture roots spiritual steadiness in Christ’s exaltation and humble submission to God, never magical word guarantees.',
    personalLine: 'Quiet peace grounded in Jesus is always stronger than loud fear.',
  },
] as const;
