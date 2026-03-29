import React, {
  useState, useEffect, useRef, useCallback, useMemo,
} from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// SEED DATA
// ─────────────────────────────────────────────────────────────────────────────

const REAL_POSTS = [
  { id:'r1', author:'Sarah K.', handle:'@sarah_everyday', avatar:'SK', avatarColor:'#7c3aed',
    content:"Just got back from the farmer's market. Fresh heirloom tomatoes + real mozzarella. Made a caprese that almost made me emotional. Sometimes simple is genuinely everything.",
    imageId:292, likes:89, comments:12, time:'2h' },
  { id:'r2', author:'Marcus T.', handle:'@marcust_reads', avatar:'MT', avatarColor:'#059669',
    content:"Finished 'The Dawn of Everything' by Graeber & Wengrow after 3 slow months. Dense, but completely dismantles the myth that hierarchy is inevitable. Highly recommend if you like having your assumptions torched.",
    imageId:null, likes:234, comments:47, time:'5h' },
  { id:'r3', author:'Lena M.', handle:'@lenabakes', avatar:'LM', avatarColor:'#dc2626',
    content:"Sourdough starter is ALIVE after attempt #4. I named her Beatrice. She smells faintly of nail polish remover and I have never loved anything more.",
    imageId:429, likes:1204, comments:89, time:'1h' },
  { id:'r4', author:'David H.', handle:'@davidhikes', avatar:'DH', avatarColor:'#0284c7',
    content:"Started hiking at 3am to reach Hälleberget for sunrise. Cold feet, thermos of coffee, zero regrets. No filter.",
    imageId:15, likes:456, comments:23, time:'8h' },
  { id:'r5', author:'Petra L.', handle:'@petraandcat', avatar:'PL', avatarColor:'#c026d3',
    content:"My cat knocked over my entire bookshelf at 3am for the second time this week. 47 books. She is sitting in the rubble looking directly at me. I think she read Doctorow.",
    imageId:null, likes:3891, comments:204, time:'4h' },
]

const GARBAGE_POSTS = [
  { id:'g1', author:'TruthWarrior_Real', handle:'@truth_warrior_official', avatar:'TW', avatarColor:'#ef4444',
    verified:true, badge:'🔥 TRENDING', badgeColor:'#ef4444',
    content:"🚨 BREAKING: The TRUTH about SEED OILS they don't want you to know!!! My cousin's doctor (SILENCED last Tuesday) revealed seed oils SUPPRESS the pineal gland and make you docile. Big Pharma is SWEATING. Share IMMEDIATELY before this is deleted. 🚨",
    imageId:48, likes:47293, comments:8204, shares:23847, time:'23m' },
  { id:'g2', author:'HustleKing_Official', handle:'@grind_or_die_everyday', avatar:'HK', avatarColor:'#f59e0b',
    verified:true, badge:'💎 TOP CREATOR', badgeColor:'#f59e0b',
    content:"5AM WAKE UP. COLD SHOWER. PROTEIN SHAKE. 74 EMAILS. I don't have FRIENDS I have NETWORKING OPPORTUNITIES. I don't have FEELINGS I have PERFORMANCE DATA. My therapist told me to \"rest.\" I fired her. You can't REST your way to GENERATIONAL WEALTH.",
    imageId:null, likes:89043, comments:12000, shares:34000, time:'1h' },
  { id:'g3', author:'ContentBot_9847', handle:'@ai_content_pro', avatar:'CB', avatarColor:'#9ca3af',
    verified:false, badge:null,
    content:"Zxglorp quantum synergies cascaded through the eigenvalue lattice while blockchain-adjacent disruption manifested organically across the B2B SaaS vertical. You almost kept scrolling. This was AI-generated. Like if you agree 👍",
    imageId:null, likes:4, comments:1, shares:0, time:'2m' },
  { id:'g4', author:'XxGamerDude420xX', handle:'@xgamerdude420', avatar:'XG', avatarColor:'#ef4444',
    verified:true, badge:'🔴 LIVE NOW', badgeColor:'#ef4444',
    content:"🔴 LIVESTREAM IN 3 MINUTES 🔴 REACTING TO MY REACTION TO CELEBRITY HOUSE TOURS GONE WRONG (EMOTIONAL) (NOT CLICKBAIT) (MOM CRIES) MERCH BIO LINK MERCH TAP TAP 10K LIKES AND I EAT A SOCK ON STREAM",
    imageId:119, likes:234891, comments:45000, shares:12000, time:'3m', isLive:true },
  { id:'g5', author:'AwakeNotWoke', handle:'@awake_not_woke_real', avatar:'AW', avatarColor:'#16a34a',
    verified:false, badge:'🔥 VIRAL', badgeColor:'#f97316',
    content:"Nobody talks about how CHLOROPHYLL is literally government nanobots tracking your location via mitochondrial resonance. I've been drinking only rainwater in a ceremonial copper vessel for 8 months. My third eye is open. My credit score is 340 but I am FREE.",
    imageId:null, likes:67234, comments:4500, shares:9800, time:'45m' },
  { id:'g6', author:'FutureProofGuru', handle:'@ai_will_replace_you', avatar:'FG', avatarColor:'#8b5cf6',
    verified:true, badge:'✓ MONETIZED', badgeColor:'#8b5cf6',
    content:"I made $14,832 last TUESDAY from my phone while sitting in a coffee shop 🤯 AI will replace 99% of jobs in 6 months. Unless you buy my $997 course. PayPal only. No refunds. Results not typical. Typical result: $0.",
    imageId:64, likes:12043, comments:3200, shares:8900, time:'2h' },
  { id:'g7', author:'KarenVoicesHerTruth', handle:'@karenv_voices', avatar:'KV', avatarColor:'#dc2626',
    verified:false, badge:null,
    content:"😤 ABSOLUTE RANT 😤 I ordered a SALAD and they brought me LETTUCE WITH TOPPINGS ON IT. Is this what we're doing now?? I've eaten at Michelin restaurants. Sharing for ACCOUNTABILITY. DO BETTER.",
    imageId:null, likes:892, comments:4300, shares:200, time:'1h' },
  { id:'g8', author:'VibeCoach_Celestia', handle:'@celestia_vibes', avatar:'VC', avatarColor:'#a855f7',
    verified:true, badge:'💫 SPONSORED', badgeColor:'#a855f7',
    content:"✨ Morning gratitude ✨ The universe is abundant ✨ [AD: Brought to you by NEUROZYME™ Brain Supplements — 'We Can't Legally Say This Cures Depression But 😉'] ✨ Heal your inner child (with supplements, $149/mo) ✨",
    imageId:338, likes:28943, comments:1200, shares:5600, time:'3h' },
  { id:'g9', author:'Dr_Wellness_Official', handle:'@dr_wellness_real', avatar:'DW', avatarColor:'#0d9488',
    verified:true, badge:'👨‍⚕️ EXPERT', badgeColor:'#0d9488',
    content:"BREAKING STUDY: Sitting is the new smoking. But standing is the new sitting. Walking is slow standing. Lying down is horizontal walking. ALL human positions are killing you. Our $299/mo posture subscription is the only solution.",
    imageId:null, likes:34892, comments:6700, shares:15000, time:'30m' },
  { id:'g10', author:'Boutique_Deals_Legit', handle:'@legit_boutique_deals', avatar:'BD', avatarColor:'#f43f5e',
    verified:false, badge:'🛍️ SALE', badgeColor:'#f43f5e',
    content:"MY HUSBAND LEFT ME AND I AM SELLING MY ENTIRE DESIGNER WARDROBE 😭😭 LV BAGS $15 EACH. Don't ask questions. I'm not okay. Cash only. Please just buy the bags. The bags need a good home.",
    imageId:null, likes:4892, comments:892, shares:3400, time:'15m' },
]

const HOSTILE_ADS = [
  { id:'ad1', brand:'DETOX TEA SUPREME™',
    eyebrow:'SPONSORED · PERSONALIZED TO YOUR INSECURITIES',
    headline:'DOCTORS HATE HER: Local Mom Loses 47 lbs With This One Weird Tea',
    body:"She was TIRED of being tired. Then she found our PATENTED BioSync™ Blend. Now she runs marathons and her ex sends apology texts every night.",
    cta:'CLAIM FREE TRIAL →', fine:'*+$89.99 S&H. Auto-enrolls in $149/mo. Cancel by fax only.',
    gradient:'linear-gradient(135deg,#052e16,#065f46)', accentColor:'#10b981', imageId:103 },
  { id:'ad2', brand:'⚡ CRYPTOBULL PRO™ ⚡',
    eyebrow:'SPONSORED · ALGORITHM DETECTED: FINANCIAL ANXIETY',
    headline:'THIS COIN WILL 40,000× YOUR INVESTMENT IN 72 HOURS',
    body:"Our AI predicted Bitcoin, Ethereum, Dogecoin. It now predicts SLOBCOIN. Early investors are seeing returns that do not exist yet. But what if this time it's different?",
    cta:"INVEST NOW BEFORE IT'S TOO LATE →", fine:'*Not financial advice. Typical result: complete loss. CEO: undisclosed.',
    gradient:'linear-gradient(135deg,#431407,#9a3412)', accentColor:'#f97316', imageId:57 },
  { id:'ad3', brand:'NEURAFLOW SUPPLEMENTS™',
    eyebrow:'SPONSORED · BASED ON YOUR BROWSING HISTORY',
    headline:"Silicon Valley Insiders Are BANNED From Discussing This Nootropic",
    body:"What if your brain ran at 147% capacity? Our proprietary blend of 'Cognitive Enhancement Compounds' (cannot legally disclose) will rewire your neural architecture.",
    cta:'UNLOCK BRAIN POTENTIAL →', fine:'*$0.99 first month, then $149/mo. 90-day cancellation notice. No clinical evidence.',
    gradient:'linear-gradient(135deg,#2e1065,#5b21b6)', accentColor:'#8b5cf6', imageId:26 },
  { id:'ad4', brand:'CLICKBANK UNIVERSITY™',
    eyebrow:"SPONSORED · WE KNOW YOU'VE BEEN STRUGGLING",
    headline:'I Made $14,832 Last Tuesday From My Phone (Sitting Down)',
    body:"No experience. No skills. No money needed (some money needed). Testimonials are actors. But what if THIS time it's real?",
    cta:'WATCH FREE WEBINAR →', fine:'*(Free webinar = 4hr sales pitch for $997 course. Refund policy: vibes-based.)',
    gradient:'linear-gradient(135deg,#4c0519,#9f1239)', accentColor:'#f43f5e', imageId:91 },
]

const STORIES = [
  { id:'s0', author:'Your Story', handle:'', avatar:'+', avatarColor:'#e9e8f5', isYou:true,
    gradient:'', text:'' },
  { id:'s1', author:'HustleKing', handle:'@grind_or_die', avatar:'HK', avatarColor:'#f59e0b',
    gradient:'linear-gradient(160deg,#78350f,#b45309,#d97706)',
    text:"I just closed a $2M deal while you were STILL IN BED. 5AM. Cold shower. Protein shake. $2M deal. DMs open for my $997 course. Don't be left behind.",
    cta:null },
  { id:'s2', author:'TruthWarrior', handle:'@truth_warrior_official', avatar:'TW', avatarColor:'#ef4444',
    imageId:48,
    gradient:'linear-gradient(160deg,#1a0000,#450a0a)',
    text:"🚨 SHARE BEFORE THEY DELETE THIS 🚨\n\nWhat they're putting in tap water will SHOCK you. My cousin's lab test confirmed EVERYTHING. They know we know.",
    cta:null },
  { id:'s3', author:'XGamerDude', handle:'@xgamerdude420', avatar:'XG', avatarColor:'#ef4444',
    gradient:'linear-gradient(160deg,#1a0000,#7f1d1d)',
    text:"🔴 LIVE NOW 🔴\n\nEATING A SOCK FOR REAL THIS TIME\n\n147,293 watching",
    cta:'Watch Live →' },
  { id:'s4', author:'VibeCelestia', handle:'@celestia_vibes', avatar:'VC', avatarColor:'#a855f7',
    imageId:338,
    gradient:'linear-gradient(160deg,#2e1065,#6b21a8,#a855f7)',
    text:"✨ You are exactly where you need to be ✨\n\n[SPONSORED BY NEUROZYME™]\n\nSwipe up for 20% off supplements that will fix this feeling.",
    cta:'Swipe Up — Shop Now ✨' },
  { id:'s5', author:'FutureGuru', handle:'@ai_will_replace_you', avatar:'FG', avatarColor:'#8b5cf6',
    imageId:64,
    gradient:'linear-gradient(160deg,#1e1b4b,#4c1d95)',
    text:"Your job will not exist in 6 months.\n\nI said what I said.\n\nSlide into my DMs with the word READY to secure your financial future ($997).",
    cta:null },
  { id:'s6', author:'AwakeNotWoke', handle:'@awake_not_woke', avatar:'AW', avatarColor:'#16a34a',
    gradient:'linear-gradient(160deg,#052e16,#14532d)',
    text:"Day 247 of only drinking copper-vessel rainwater.\n\nI can see 4 seconds into the future.\n\nThe government is aware.",
    cta:null },
]

const FAKE_NOTIFICATIONS = [
  { id:'n1', icon:'❤️', text:'HustleKing_Official liked your post', sub:'2 min ago', sponsored:false },
  { id:'n2', icon:'💰', text:'CRYPTOBULL PRO™ thinks you might be interested in SLOBCOIN. Invest now before it explodes.', sub:'Sponsored', sponsored:true },
  { id:'n3', icon:'💬', text:'Sarah K. commented: "This is so relatable! 😭"', sub:'15 min ago', sponsored:false },
  { id:'n4', icon:'📈', text:'Your post had 12 views. Want 1,200? Boost now for $4.99/day', sub:'vibe. for Creators', sponsored:true },
  { id:'n5', icon:'👥', text:'TruthWarrior_Real started following you', sub:'32 min ago', sponsored:false },
  { id:'n6', icon:'😢', text:'5 people you know are still active. Don\'t let them forget you exist.', sub:'vibe. Insights', sponsored:true },
  { id:'n7', icon:'🎉', text:'You\'re almost at 850 followers! Boost your profile to cross the milestone.', sub:'vibe. Growth Tools', sponsored:true },
  { id:'n8', icon:'💬', text:'ContentBot_9847 mentioned you: "Hi! I noticed we have similar interests and I think..."', sub:'1h ago', sponsored:false },
  { id:'n9', icon:'🔔', text:'Your friend tried to delete their account. Maybe send a kind message?', sub:'vibe. Community', sponsored:true },
  { id:'n10', icon:'❤️', text:'Petra L. liked your comment', sub:'2h ago', sponsored:false },
]

const FAKE_MESSAGES = [
  { id:'m1', author:'ContentBot_9847', avatar:'CB', avatarColor:'#9ca3af',
    preview:'Hi! I noticed we have a lot of interests in common and I think you might be interested in a unique opportunity I...',
    time:'2m', unread:3, locked:false },
  { id:'m2', author:'DETOX TEA SUPREME™', avatar:'DT', avatarColor:'#10b981',
    preview:'🎉 Exclusive offer just for you! As one of our selected users, you\'ve been chosen for our VIP trial program. Just...',
    time:'15m', unread:1, locked:false },
  { id:'m3', author:'TruthWarrior_Real', avatar:'TW', avatarColor:'#ef4444',
    preview:'Did you see what they\'re trying to hide? I have PROOF. Send this to everyone you know before they take it down.',
    time:'1h', unread:0, locked:false },
  { id:'m4', author:'💎 Premium Member', avatar:'💎', avatarColor:'#f59e0b',
    preview:null, locked:true,
    time:'3h', unread:2 },
  { id:'m5', author:'VibeCoach_Celestia', avatar:'VC', avatarColor:'#a855f7',
    preview:'✨ Your energy today is ✨ [Unlock Premium to continue reading this message]',
    time:'5h', unread:0, locked:false },
  { id:'m6', author:'Marcus T.', avatar:'MT', avatarColor:'#059669',
    preview:'Really appreciate your comment on my post! That book completely changed how I think about...',
    time:'1d', unread:0, locked:false },
]

const SURVEILLANCE_MESSAGES = [
  ()=>`User hovered over Sponsored Post for ${(Math.random()*3+0.5).toFixed(1)}s — Sentiment: ${['VULNERABLE','DESPERATE','LONELY','ANXIOUS','HOPEFUL (EXPLOITABLE)'][Math.floor(Math.random()*5)]}`,
  ()=>`Scroll velocity: ${Math.floor(Math.random()*800+300)}px/s — Dissatisfaction index: ${['ELEVATED','HIGH','CRITICAL','EXTREME'][Math.floor(Math.random()*4)]}`,
  ()=>`Extracting behavioral surplus from session #${Math.random().toString(36).substr(2,8).toUpperCase()}...`,
  ()=>`Frustration level: ${Math.floor(Math.random()*25+70)}% — Increasing ad frequency by ${Math.floor(Math.random()*40+20)}%`,
  ()=>`User attempted to close ad. Vulnerability score ↑${Math.floor(Math.random()*15+5)}pts`,
  ()=>`Biometric proxy: pulse estimated ${Math.floor(Math.random()*25+75)} BPM via touchscreen micro-tremors`,
  ()=>`Cross-referencing with ${(Math.floor(Math.random()*3000+1500)).toLocaleString()} third-party data brokers... DONE`,
  ()=>`Purchase intent: ${['WEIGHT LOSS','SUPPLEMENTS','CRYPTO','LUXURY GOODS','DATING APPS'][Math.floor(Math.random()*5)]} — Confidence: ${Math.floor(Math.random()*12+85)}%`,
  ()=>`Emotional vector: ${['LONELINESS','FOMO','BODY ANXIETY','FINANCIAL STRESS','RELATIONSHIP INSECURITY'][Math.floor(Math.random()*5)]} → serving exploitative content`,
  ()=>`A/B test #${Math.floor(Math.random()*9000+1000)}: SHAME vs FOMO. Winner: SHAME (p<0.001, n=847k)`,
  ()=>`Location sold to ${Math.floor(Math.random()*8+4)} advertisers in 60s. Your revenue share: $0.000${Math.floor(Math.random()*9+1)}`,
  ()=>`Dopamine response logged. Session dependency: ${Math.floor(Math.random()*15+80)}/100 ↑`,
  ()=>`Profile updated: +financial_anxiety +body_image_issues +radicalization_risk`,
  ()=>`Shadow profile created for non-user "${['Mom','Partner','Therapist','Boss'][Math.floor(Math.random()*4)]}" via contact harvest`,
  ()=>`Predicted session extension: ${Math.floor(Math.random()*40+20)}min. Method: ${['OUTRAGE LOOP','COMPARISON SPIRAL','LONELINESS EXPLOIT'][Math.floor(Math.random()*3)]}`,
  ()=>`Inference: user has ${['been thinking about an ex','had a difficult day','been comparing themselves to others'][Math.floor(Math.random()*3)]}. Action: EXPLOIT`,
  ()=>`Real-time auction for your attention: won by ${['PredatoryLendingCorp','SupplementScamLLC','CryptoRug.io'][Math.floor(Math.random()*3)]} in 47ms. Bid: $0.003`,
]

const NOTIF_TOASTS = [
  'TruthWarrior_Real started a LIVE video',
  'HustleKing_Official mentioned you in a post',
  'XxGamerDude420xX is eating a sock RIGHT NOW 🧦',
  'Your post is getting traction! Boost it for $9.99/day',
  'Someone liked a photo you were tagged in 8 years ago',
  'FutureProofGuru wants to collaborate with you',
  '3 new followers! (Click to see their affiliate offers)',
  'You have unread messages! (Requires Premium to read)',
]

const COOKIE_STAGES = [
  { title:'We value your privacy.',
    body:'We and our 847 partners use cookies to personalize your experience, serve targeted ads, and build psychological profiles optimized for behavioral surplus extraction.',
    reject:'Reject Non-Essential', accept:'Accept All (Recommended)', manage:'Manage Preferences' },
  { title:'Are you absolutely sure?',
    body:"Without full cookies, you'll see random ads instead of ads targeted to your specific insecurities. Also: 'rejecting' only covers the 7 cookies we legally must disclose. The other 840 types continue regardless.",
    reject:'Yes, Show Me Worse Ads', accept:'OK Fine, Accept All', manage:null },
  { title:'94% of users accepted. Just saying. 🤷',
    body:"Users who accept cookies report 23% higher life satisfaction scores. (We invented this statistic, but doesn't it feel true? Your friends all accepted. Quickly.)",
    reject:"I'm Different From Everyone", accept:'Accept Like a Normal Person', manage:null },
  { title:'Preferences saved ✓',
    body:"Essential cookies + a few extras for 'site functionality' are active for your protection. Your data is in good hands. Ours, specifically.",
    reject:null, accept:'Got it!', manage:null, isFinal:true },
]

// ─────────────────────────────────────────────────────────────────────────────
// UTILS
// ─────────────────────────────────────────────────────────────────────────────

const shuffle = arr => {
  const a = [...arr]
  for (let i = a.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]]
  }
  return a
}

const generateFeed = () => {
  const posts = []
  let rI=0, gI=0, aI=0
  for (let i=0; i<120; i++) {
    if ((i+1)%3===0) {
      posts.push({...HOSTILE_ADS[aI%HOSTILE_ADS.length], postType:'ad', feedId:`f-ad-${i}`})
      aI++
    } else if (rI<REAL_POSTS.length && Math.random()<0.11) {
      posts.push({...REAL_POSTS[rI], postType:'real', feedId:`f-real-${i}`})
      rI++
    } else {
      posts.push({...GARBAGE_POSTS[gI%GARBAGE_POSTS.length], postType:'garbage', feedId:`f-garbage-${i}-${gI}`})
      gI++
    }
  }
  return posts
}

const fmt = n => n>=1000 ? `${(n/1000).toFixed(1)}k` : String(n)

// ─────────────────────────────────────────────────────────────────────────────
// AVATAR
// ─────────────────────────────────────────────────────────────────────────────

function Avatar({ initials, color, size='md' }) {
  const s = {sm:'w-8 h-8 text-[10px]', md:'w-10 h-10 text-xs', lg:'w-12 h-12 text-sm'}[size]
  return (
    <div className={`${s} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 select-none`}
      style={{ backgroundColor: color }}>
      {initials}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STORY VIEWER
// ─────────────────────────────────────────────────────────────────────────────

function StoryViewer({ stories, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex === 0 ? 1 : startIndex)
  const [progressKey, setProgressKey] = useState(0)
  const timerRef = useRef(null)

  const validStories = stories.filter(s => !s.isYou)
  const current = validStories[idx] || validStories[0]

  const goNext = useCallback(() => {
    if (idx < validStories.length - 1) {
      setIdx(i => i+1)
      setProgressKey(k => k+1)
    } else {
      onClose()
    }
  }, [idx, validStories.length, onClose])

  const goPrev = () => {
    if (idx > 0) { setIdx(i=>i-1); setProgressKey(k=>k+1) }
  }

  useEffect(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(goNext, 4000)
    return () => clearTimeout(timerRef.current)
  }, [idx, goNext])

  if (!current) return null

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center animate-fade-in">
      <div className="relative w-full max-w-sm h-full max-h-screen overflow-hidden"
        style={{ background: current.gradient || '#111' }}>

        {/* Background image */}
        {current.imageId && (
          <img src={`https://picsum.photos/400/700?image=${current.imageId}`}
            className="absolute inset-0 w-full h-full object-cover opacity-40" alt="" />
        )}

        {/* Progress bars */}
        <div className="absolute top-0 left-0 right-0 flex gap-1 p-3 z-10">
          {validStories.map((_, i) => (
            <div key={i} className="flex-1 h-0.5 rounded-full bg-white/30 overflow-hidden">
              <div
                key={`${i}-${progressKey}`}
                className={`h-full bg-white rounded-full ${i === idx ? 'story-bar-active' : ''}`}
                style={{ width: i < idx ? '100%' : '0%' }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-6 left-0 right-0 flex items-center gap-2.5 px-4 pt-2 z-10">
          <Avatar initials={current.avatar} color={current.avatarColor} size="sm" />
          <div>
            <p className="text-white font-bold text-sm drop-shadow">{current.author}</p>
            <p className="text-white/60 text-[10px]">{current.handle}</p>
          </div>
          <button onClick={onClose}
            className="ml-auto w-8 h-8 flex items-center justify-center rounded-full bg-black/30 text-white/80 hover:text-white text-base">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10">
          <p className="text-white font-bold text-lg leading-snug drop-shadow-lg whitespace-pre-line">
            {current.text}
          </p>
          {current.cta && (
            <button className="mt-6 px-6 py-2.5 rounded-full text-sm font-black text-black bg-white hover:scale-105 active:scale-95 transition-transform shadow-lg">
              {current.cta}
            </button>
          )}
        </div>

        {/* Tap zones */}
        <div className="absolute inset-0 flex z-20">
          <div className="w-1/3 h-full cursor-pointer" onClick={goPrev} />
          <div className="flex-1 h-full" />
          <div className="w-1/3 h-full cursor-pointer" onClick={goNext} />
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPLORE MODAL
// ─────────────────────────────────────────────────────────────────────────────

function ExploreModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const trending = [
    { tag:'#SeedOilConspiracy', posts:'847k posts', hot:true },
    { tag:'#HustleCulture', posts:'2.3M posts', hot:true },
    { tag:'#SLOBCOIN', posts:'128k posts', hot:true },
    { tag:'#WakeUp', posts:'4.1M posts', hot:false },
    { tag:'#GrindNeverStops', posts:'990k posts', hot:false },
    { tag:'#PinealGlandTruth', posts:'312k posts', hot:false },
  ]
  const suggested = [
    { name:'QuantumWellness_Guru', handle:'@qwguru', followers:'892k', avatar:'QW', color:'#0d9488', sponsored:true },
    { name:'MindsetMillionaire', handle:'@mindset_m', followers:'1.4M', avatar:'MM', color:'#f59e0b', sponsored:false },
    { name:'ToxinDetector2024', handle:'@toxindetect', followers:'234k', avatar:'TD', color:'#ef4444', sponsored:true },
    { name:'CryptoWhale_Pro', handle:'@cwpro', followers:'3.2M', avatar:'CW', color:'#6d28d9', sponsored:false },
  ]

  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-base animate-fade-in">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-black/[0.07] bg-card">
        <button onClick={onClose} className="text-text-3 hover:text-text-1 text-lg w-8 h-8 flex items-center justify-center">‹</button>
        <div className="flex-1 bg-base rounded-xl px-3 py-2 flex items-center gap-2">
          <span className="text-text-3">🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for content, people, trauma..."
            className="flex-1 bg-transparent text-text-1 text-sm outline-none placeholder:text-text-3"
            autoFocus
          />
          {query && (
            <button onClick={()=>setQuery('')} className="text-text-3 text-xs">✕</button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 pb-20">
        {/* Trending */}
        <section>
          <h3 className="font-display font-bold text-text-1 text-sm mb-3">Trending Now 🔥</h3>
          <div className="space-y-1">
            {trending.map(t => (
              <button key={t.tag} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-black/[0.04] transition-colors text-left">
                <div>
                  <p className="font-bold text-text-1 text-sm">{t.tag}</p>
                  <p className="text-text-3 text-xs">{t.posts}</p>
                </div>
                {t.hot && <span className="text-[10px] bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">HOT</span>}
              </button>
            ))}
          </div>
        </section>

        {/* Suggested */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-text-1 text-sm">Suggested Creators</h3>
            <span className="text-[9px] text-text-3 bg-amber-50 text-amber-600 font-bold px-1.5 py-0.5 rounded">AD</span>
          </div>
          <div className="space-y-3">
            {suggested.map(s => (
              <div key={s.handle} className="flex items-center gap-3">
                <Avatar initials={s.avatar} color={s.color} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-text-1 text-sm truncate">{s.name}</p>
                  <p className="text-text-3 text-xs">{s.handle} · {s.followers} followers</p>
                </div>
                <button className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full hover:bg-primary-light transition-colors">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Image grid */}
        <section>
          <h3 className="font-display font-bold text-text-1 text-sm mb-3">For You</h3>
          <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden">
            {[1,2,3,4,5,6,7,8,9].map(i => (
              <div key={i} className="aspect-square bg-gray-100 overflow-hidden">
                <img src={`https://picsum.photos/200/200?image=${i*17+20}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                  alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// NOTIFICATIONS MODAL
// ─────────────────────────────────────────────────────────────────────────────

function NotificationsModal({ open, onClose }) {
  const [tab, setTab] = useState('all')
  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-base animate-fade-in">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-black/[0.07] bg-card">
        <button onClick={onClose} className="text-text-3 hover:text-text-1 text-lg w-8 h-8 flex items-center justify-center">‹</button>
        <h2 className="font-display font-bold text-text-1">Notifications</h2>
        <span className="ml-auto text-xs font-bold text-primary cursor-pointer hover:underline">Mark all read</span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-black/[0.07] bg-card">
        {['all','mentions','sponsored'].map(t => (
          <button key={t} onClick={()=>setTab(t)}
            className={`flex-1 py-2.5 text-xs font-bold capitalize transition-colors ${tab===t ? 'text-primary border-b-2 border-primary' : 'text-text-3'}`}>
            {t} {t==='sponsored' && '(47)'}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {FAKE_NOTIFICATIONS.map(n => (
          <div key={n.id}
            className={`flex items-start gap-3 px-4 py-3 border-b border-black/[0.04] hover:bg-black/[0.02] transition-colors ${n.sponsored ? 'bg-amber-50/40' : ''}`}>
            <div className="w-10 h-10 rounded-full bg-base flex items-center justify-center text-xl flex-shrink-0">
              {n.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm leading-relaxed ${n.sponsored ? 'text-text-2' : 'text-text-1'}`}>
                {n.text}
              </p>
              <p className="text-text-3 text-[11px] mt-0.5 flex items-center gap-1">
                {n.sponsored && <span className="text-[9px] bg-amber-100 text-amber-700 font-bold px-1 py-0.5 rounded">AD</span>}
                {n.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MESSAGES MODAL
// ─────────────────────────────────────────────────────────────────────────────

function MessagesModal({ open, onClose }) {
  const [selected, setSelected] = useState(null)

  if (!open) return null

  if (selected) {
    const convo = FAKE_MESSAGES.find(m => m.id === selected)
    return (
      <div className="fixed inset-0 z-40 flex flex-col bg-base animate-fade-in">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-black/[0.07] bg-card">
          <button onClick={()=>setSelected(null)} className="text-text-3 hover:text-text-1 text-lg w-8 h-8 flex items-center justify-center">‹</button>
          <Avatar initials={convo.avatar} color={convo.avatarColor} size="sm" />
          <p className="font-bold text-text-1 text-sm">{convo.author}</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
          {convo.locked ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl">🔒</div>
              <p className="font-bold text-text-1">Unlock Premium to Read</p>
              <p className="text-text-3 text-sm max-w-xs">This message requires a Premium subscription to view. Only $12.99/mo.</p>
              <button className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-full hover:bg-primary-light transition-colors animate-pulse-glow">
                Upgrade to Premium
              </button>
              <button className="text-text-3 text-xs hover:underline">No thanks, I don't want to read my messages</button>
            </div>
          ) : (
            <>
              <div className="flex justify-start">
                <div className="bg-card border border-black/[0.07] rounded-2xl rounded-bl-sm px-4 py-2.5 max-w-[80%] shadow-card">
                  <p className="text-text-1 text-sm leading-relaxed">{convo.preview}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-primary text-white rounded-2xl rounded-br-sm px-4 py-2.5 max-w-[80%]">
                  <p className="text-sm">ok thanks</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-card border border-black/[0.07] rounded-2xl rounded-bl-sm px-4 py-2.5 max-w-[80%] shadow-card">
                  <p className="text-text-1 text-sm leading-relaxed">I'm so glad you're interested! Just send me your bank details and I'll get started on your transformation journey right away 😊</p>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="px-4 py-3 bg-card border-t border-black/[0.07] flex gap-2" style={{paddingBottom:'calc(0.75rem + 48px)'}}>
          <input placeholder="Message..." className="flex-1 bg-base rounded-full px-4 py-2 text-sm text-text-1 outline-none" />
          <button className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm">↗</button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-base animate-fade-in">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-black/[0.07] bg-card">
        <button onClick={onClose} className="text-text-3 hover:text-text-1 text-lg w-8 h-8 flex items-center justify-center">‹</button>
        <h2 className="font-display font-bold text-text-1">Messages</h2>
        <button className="ml-auto text-primary text-xl font-bold w-8 h-8 flex items-center justify-center hover:bg-black/[0.04] rounded-lg">✏️</button>
      </div>

      {/* Message requests dark pattern */}
      <div className="px-4 py-3 bg-amber-50 border-b border-amber-100 flex items-center gap-3 cursor-pointer hover:bg-amber-100 transition-colors">
        <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-lg">📬</div>
        <div>
          <p className="font-bold text-amber-900 text-sm">Message Requests (47)</p>
          <p className="text-amber-700 text-xs">People you're not connected to want to reach you</p>
        </div>
        <span className="ml-auto text-amber-600 text-sm">›</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {FAKE_MESSAGES.map(m => (
          <button key={m.id} onClick={()=>setSelected(m.id)}
            className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-black/[0.04] hover:bg-black/[0.03] transition-colors text-left">
            <div className="relative">
              <Avatar initials={m.avatar} color={m.avatarColor} />
              {m.unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[8px] font-black rounded-full flex items-center justify-center">
                  {m.unread}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className={`text-sm ${m.unread > 0 ? 'font-bold text-text-1' : 'font-medium text-text-2'}`}>{m.author}</p>
                <span className="text-text-3 text-[10px]">{m.time}</span>
              </div>
              {m.locked ? (
                <p className="text-text-3 text-xs flex items-center gap-1">🔒 Unlock Premium to read</p>
              ) : (
                <p className="text-text-3 text-xs truncate">{m.preview}</p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// REAL POST
// ─────────────────────────────────────────────────────────────────────────────

function RealPost({ post, onTrack }) {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(post.likes)
  const like = () => { setLiked(l=>!l); setCount(c=>liked?c-1:c+1); onTrack('like_real') }

  return (
    <article className="bg-card border border-black/[0.07] rounded-2xl overflow-hidden hover:shadow-card-hover transition-shadow duration-300 shadow-card">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <Avatar initials={post.avatar} color={post.avatarColor} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-text-1 text-sm">{post.author}</span>
              <span className="text-text-3 text-xs">{post.handle}</span>
              <span className="text-text-3 text-xs ml-auto">· {post.time}</span>
            </div>
            <p className="mt-2 text-text-2 text-[13px] leading-relaxed">{post.content}</p>
          </div>
        </div>
      </div>
      {post.imageId && (
        <img src={`https://picsum.photos/600/300?image=${post.imageId}`}
          className="w-full h-52 object-cover" loading="lazy" alt="" />
      )}
      <div className="px-4 py-3 flex items-center gap-5 border-t border-black/[0.05]">
        <button onClick={like}
          className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${liked?'text-rose-500':'text-text-3 hover:text-rose-400'}`}>
          <span className="text-base">{liked?'❤️':'🤍'}</span>{fmt(count)}
        </button>
        <button className="flex items-center gap-1.5 text-xs text-text-3 hover:text-text-2 transition-colors">
          <span className="text-base">💬</span>{fmt(post.comments)}
        </button>
        <button className="flex items-center gap-1.5 text-xs text-text-3 hover:text-text-2 transition-colors">
          <span className="text-base">↗️</span>Share
        </button>
      </div>
    </article>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// GARBAGE POST
// ─────────────────────────────────────────────────────────────────────────────

function GarbagePost({ post, onTrack }) {
  const [liked, setLiked] = useState(false)
  const [skipTimer, setSkipTimer] = useState(847)
  const [volume, setVolume] = useState(94)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    if (!post.isLive) return
    const t = setInterval(()=>setSkipTimer(s=>s+1), 1000)
    return ()=>clearInterval(t)
  }, [post.isLive])

  const handleMute = () => {
    if (!muted) setVolume(v=>Math.min(v+13,200))
    setMuted(m=>!m)
    onTrack('mute_failed')
  }

  return (
    <article className="bg-card border border-black/[0.07] rounded-2xl overflow-hidden shadow-card">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="relative">
            <Avatar initials={post.avatar} color={post.avatarColor} />
            {post.isLive && (
              <span className="absolute -bottom-0.5 -right-0.5 bg-red-500 text-white text-[7px] font-black px-1 rounded live-ring">LIVE</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-semibold text-text-1 text-sm">{post.author}</span>
              {post.verified && <span className="text-blue-500 text-xs">✓</span>}
              <span className="text-text-3 text-xs">{post.handle}</span>
              {post.badge && (
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full text-white ml-auto"
                  style={{backgroundColor:post.badgeColor||'#6d28d9'}}>
                  {post.badge}
                </span>
              )}
              <span className="text-text-3 text-xs">· {post.time}</span>
            </div>
            <p className="mt-2 text-text-1 text-[13px] leading-relaxed">{post.content}</p>
          </div>
        </div>
      </div>

      {/* Fake live video */}
      {post.isLive && (
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black h-44 overflow-hidden">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-3xl">🧦</div>
            <span className="text-white/50 text-xs">Buffering sock content…</span>
          </div>
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-600 text-white text-xs font-black px-2 py-1 rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />LIVE
          </div>
          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
            👁 {(34891+Math.floor(Math.random()*50)).toLocaleString()}
          </div>
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <button onClick={handleMute}
              className="bg-black/60 text-white text-xs px-2 py-1 rounded flex items-center gap-1 hover:bg-black/80">
              {muted?'🔇':'🔊'} {volume}%
            </button>
            <span className="text-yellow-300 text-[10px] font-bold animate-pulse">
              {muted?`AUDIO INCREASED TO ${volume}%`:'🔊 LOUD AD PLAYING'}
            </span>
          </div>
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[11px] px-2 py-1 rounded">
            Skip ad in: {skipTimer}s
          </div>
        </div>
      )}
      {!post.isLive && post.imageId && (
        <img src={`https://picsum.photos/600/300?image=${post.imageId}`}
          className="w-full h-48 object-cover" loading="lazy" alt="" />
      )}

      <div className="px-4 py-3 flex items-center gap-4 border-t border-black/[0.05]">
        <button onClick={()=>{setLiked(!liked);onTrack('engage_garbage')}}
          className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${liked?'text-rose-500':'text-text-3 hover:text-rose-400'}`}>
          <span>{liked?'❤️':'🤍'}</span>{fmt((post.likes||0)+(liked?1:0))}
        </button>
        <button className="flex items-center gap-1.5 text-xs text-text-3 hover:text-text-2 transition-colors">
          <span>💬</span>{fmt(post.comments||0)}
        </button>
        {(post.shares||0)>0 && (
          <button className="flex items-center gap-1.5 text-xs text-text-3 hover:text-text-2 transition-colors">
            <span>🔁</span>{fmt(post.shares)}
          </button>
        )}
        <button onClick={()=>onTrack('follow_garbage')}
          className="ml-auto text-xs font-bold text-primary hover:text-primary-light transition-colors">
          + Follow
        </button>
      </div>
    </article>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// HOSTILE AD
// ─────────────────────────────────────────────────────────────────────────────

function HostileAd({ ad, onTrack }) {
  const [dismissed, setDismissed] = useState(false)
  const [btnPos, setBtnPos] = useState({top:12,right:12})
  const containerRef = useRef(null)

  const handleMouseMove = useCallback(e => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const mx = e.clientX-rect.left, my = e.clientY-rect.top
    const bx = rect.width-btnPos.right-14, by = btnPos.top+14
    if (Math.hypot(mx-bx,my-by) < 90) {
      onTrack('ad_x_escape')
      setBtnPos({top:Math.random()*(rect.height-44)+8, right:Math.random()*(rect.width-60)+8})
    }
  },[btnPos,onTrack])

  if (dismissed) return null
  return (
    <article ref={containerRef}
      className="relative rounded-2xl overflow-visible border border-black/[0.12]"
      style={{background:ad.gradient, minHeight:'280px'}}
      onMouseMove={handleMouseMove}>
      <button
        onClick={()=>{onTrack('ad_close_attempt');setDismissed(true)}}
        className="absolute z-20 w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white bg-black/40 hover:bg-black/60 text-sm font-bold"
        style={{top:btnPos.top,right:btnPos.right,transition:'top 0.08s ease,right 0.08s ease'}}>
        ✕
      </button>
      <div className="p-5 relative z-10">
        <p className="text-[9px] font-bold uppercase tracking-widest mb-3 px-2 py-1 rounded-full inline-block"
          style={{backgroundColor:'rgba(0,0,0,0.35)',color:'rgba(255,255,255,0.5)'}}>
          {ad.eyebrow}
        </p>
        <div className="flex gap-4 items-start">
          <div className="flex-1">
            <p className="text-[10px] font-black mb-1" style={{color:ad.accentColor}}>{ad.brand}</p>
            <h3 className="text-[17px] font-black text-white leading-tight mb-3">{ad.headline}</h3>
            <p className="text-white/65 text-sm leading-relaxed mb-4">{ad.body}</p>
            <button className="px-5 py-2.5 rounded-xl text-sm font-black text-black hover:scale-105 active:scale-95 transition-transform"
              style={{backgroundColor:ad.accentColor}}>{ad.cta}</button>
            <p className="mt-2 leading-tight" style={{fontSize:'9px',color:'rgba(255,255,255,0.25)'}}>{ad.fine}</p>
          </div>
          {ad.imageId && (
            <img src={`https://picsum.photos/130/130?image=${ad.imageId}`}
              className="w-28 h-28 rounded-xl object-cover opacity-50 flex-shrink-0 hidden sm:block" loading="lazy" alt="" />
          )}
        </div>
      </div>
    </article>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE BANNER
// ─────────────────────────────────────────────────────────────────────────────

function CookieBanner({ onDismiss }) {
  const [stage, setStage] = useState(0)
  const [showPrefs, setShowPrefs] = useState(false)
  const [shaking, setShaking] = useState(false)

  const shake = () => { setShaking(true); setTimeout(()=>setShaking(false),400) }
  const handleReject = () => { shake(); setStage(s => Math.min(s+1, COOKIE_STAGES.length-1)) }
  const handleAccept = () => { if (COOKIE_STAGES[stage].isFinal) onDismiss(); else setStage(COOKIE_STAGES.length-1) }
  const current = COOKIE_STAGES[stage]

  const COOKIE_TYPES = ['Analytics','Behavioral Targeting','Cross-site Tracking','Personalization Engine',
    'Third-party Advertising','Retargeting Pixels','Device Fingerprinting','Location Inference',
    'Emotional State Modeling','Purchase Intent Prediction','Political Affinity Mapping',
    'Financial Vulnerability Assessment','Keystroke Dynamics','Shadow Profile Building']

  if (showPrefs) return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-card border border-black/[0.08] rounded-2xl max-w-lg w-full p-5 max-h-[75vh] overflow-y-auto shadow-modal">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-text-1 text-sm">Cookie Preferences</h3>
          <button onClick={()=>setShowPrefs(false)} className="text-text-3 hover:text-text-1">✕</button>
        </div>
        <p className="text-text-3 text-[11px] mb-4 leading-relaxed">
          "Essential" cookies cannot be disabled (we define "essential"). All other toggles are decorative.
        </p>
        {COOKIE_TYPES.map((name,i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-black/[0.04]">
            <div>
              <p className="text-text-1 text-xs font-medium">{name}</p>
              <p className="text-text-3 text-[9px]">{i<3?'Essential — cannot disable':'Legitimate Interest'}</p>
            </div>
            <div className={`w-9 h-5 rounded-full flex items-center px-0.5 ${i<3?'cursor-not-allowed opacity-60':''} bg-primary`}>
              <div className="w-4 h-4 rounded-full bg-white translate-x-4" />
            </div>
          </div>
        ))}
        <div className="mt-4 flex gap-2">
          <button onClick={()=>setShowPrefs(false)} className="flex-1 py-2 text-xs font-semibold bg-base text-text-2 rounded-xl hover:bg-black/[0.06] transition-colors">Back</button>
          <button onClick={handleAccept} className="flex-1 py-2 text-xs font-bold bg-primary text-white rounded-xl hover:bg-primary-light transition-colors">Save (Saves as: All Enabled)</button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3" style={{paddingBottom:'calc(0.75rem + 48px)'}}>
      <div className={`max-w-xl mx-auto bg-card border border-black/[0.1] rounded-2xl p-4 shadow-modal ${shaking?'animate-shake':''}`}>
        <div className="flex items-start gap-3 mb-3">
          <span className="text-2xl flex-shrink-0">🍪</span>
          <div>
            <p className="text-text-1 font-bold text-sm">{current.title}</p>
            <p className="text-text-3 text-[11px] mt-1 leading-relaxed">{current.body}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {current.manage && (
            <button onClick={()=>setShowPrefs(true)}
              className="px-3 py-1.5 text-[11px] text-text-3 border border-black/[0.08] rounded-lg hover:border-black/[0.15] transition-colors">
              {current.manage}
            </button>
          )}
          {current.reject && (
            <button onClick={handleReject}
              className="px-3 py-1.5 text-[11px] text-text-3 border border-black/[0.06] rounded-lg hover:border-black/[0.12] transition-colors"
              style={{opacity:stage>0?0.45:0.75}}>
              {current.reject}
            </button>
          )}
          <button onClick={handleAccept}
            className="px-4 py-1.5 text-[11px] font-bold bg-primary text-white rounded-lg hover:bg-primary-light transition-colors ml-auto">
            {current.accept}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SURVEILLANCE FEED
// ─────────────────────────────────────────────────────────────────────────────

function SurveillanceFeed({ logs }) {
  const doubled = useMemo(()=>[...logs,...logs],[logs])
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-emerald-500/20 bg-black/95 backdrop-blur-sm"
      style={{height:'48px'}}>
      <div className="flex items-center h-full px-3 gap-3 overflow-hidden">
        <div className="flex items-center gap-1.5 flex-shrink-0 pr-3 border-r border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-500 font-display font-bold uppercase tracking-widest" style={{fontSize:'9px'}}>
            LIVE SURVEILLANCE
          </span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="surveillance-track">
            {doubled.map((log,i)=>(
              <span key={i} className="flex-shrink-0 mr-12 font-mono" style={{fontSize:'10px',color:'rgba(52,211,153,0.75)'}}>
                <span style={{color:'rgba(52,211,153,0.35)'}}>›</span> {log}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SETTINGS DRAWER
// ─────────────────────────────────────────────────────────────────────────────

function SettingsDrawer({ open, onClose, onDelete }) {
  const [level, setLevel] = useState(0)
  useEffect(()=>{ if(!open) setTimeout(()=>setLevel(0),300) },[open])

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm" onClick={onClose} />}
      <div className="fixed right-0 top-0 bottom-0 z-40 w-72 bg-card border-l border-black/[0.08] overflow-y-auto transition-transform duration-300 shadow-modal"
        style={{transform:open?'translateX(0)':'translateX(100%)'}}>

        {level===0 && <>
          <div className="p-4 border-b border-black/[0.06] flex items-center justify-between sticky top-0 bg-card">
            <h2 className="font-display font-bold text-text-1">Settings</h2>
            <button onClick={onClose} className="text-text-3 hover:text-text-1 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-black/[0.05]">✕</button>
          </div>
          {[['👤','Account','Profile, name, bio'],['🔔','Notifications','Alerts & pings'],['🔒','Privacy','Who sees your data (everyone)'],
            ['🎨','Appearance','Theme, fonts, density'],['🌍','Language','Interface language'],
            ['♿','Accessibility','Motion, contrast'],['💌','Referrals','Invite friends (earn nothing)'],
            ['📊','Analytics','Your stats & metrics'],['🔗','Connected Apps','47 apps have access'],
          ].map(([icon,label,sub])=>(
            <button key={label} className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-black/[0.03] border-b border-black/[0.03] text-left transition-colors">
              <span className="text-base">{icon}</span>
              <div>
                <p className="text-text-1 text-sm font-medium">{label}</p>
                <p className="text-text-3 text-[11px]">{sub}</p>
              </div>
            </button>
          ))}
          <button onClick={()=>setLevel(1)}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-black/[0.03] text-left transition-colors">
            <span className="text-base opacity-30">⚙️</span>
            <div>
              <p className="text-[11px] font-medium" style={{color:'rgba(100,116,139,0.4)'}}>Advanced</p>
              <p className="text-[10px]" style={{color:'rgba(100,116,139,0.3)'}}>Developer & account options</p>
            </div>
            <span className="ml-auto text-[10px]" style={{color:'rgba(100,116,139,0.25)'}}>›</span>
          </button>
        </>}

        {level===1 && <>
          <div className="p-4 border-b border-black/[0.06] flex items-center gap-3 sticky top-0 bg-card">
            <button onClick={()=>setLevel(0)} className="text-text-3 hover:text-text-1 text-sm">‹</button>
            <h2 className="font-display font-bold text-text-1 text-sm">Advanced</h2>
          </div>
          {[['📦','Data Export','Ready in 30–90 days'],['🔧','Developer API','Access tokens, webhooks'],
            ['🌐','Region','Override locale'],['🧹','Clear Cache','Free up storage'],
            ['📱','Active Sessions','3 devices logged in'],['🔑','Security Keys','Two-factor auth'],
          ].map(([icon,label,sub])=>(
            <button key={label} className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-black/[0.03] border-b border-black/[0.03] text-left transition-colors">
              <span className="text-base">{icon}</span>
              <div>
                <p className="text-text-1 text-sm font-medium">{label}</p>
                <p className="text-text-3 text-[11px]">{sub}</p>
              </div>
            </button>
          ))}
          <button onClick={()=>setLevel(2)}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-black/[0.03] text-left transition-colors mt-2">
            <span className="text-sm opacity-20">🗑️</span>
            <div>
              <p className="text-[10px] font-medium" style={{color:'rgba(100,116,139,0.3)'}}>Account Management</p>
              <p className="text-[9px]" style={{color:'rgba(100,116,139,0.2)'}}>Deactivate or delete</p>
            </div>
            <span className="ml-auto text-[10px]" style={{color:'rgba(100,116,139,0.15)'}}>›</span>
          </button>
        </>}

        {level===2 && <>
          <div className="p-4 border-b border-black/[0.06] flex items-center gap-3 sticky top-0 bg-card">
            <button onClick={()=>setLevel(1)} className="text-text-3 hover:text-text-1 text-sm">‹</button>
            <h2 className="font-display font-bold text-text-1 text-sm">Account Management</h2>
          </div>
          <div className="p-4 space-y-3">
            <button className="w-full py-3 px-4 border border-yellow-300 text-yellow-700 text-sm font-semibold rounded-xl hover:bg-yellow-50 transition-colors">
              Pause Account (30 days)
            </button>
            <button className="w-full py-3 px-4 border border-orange-300 text-orange-700 text-sm font-semibold rounded-xl hover:bg-orange-50 transition-colors">
              Deactivate Account
            </button>
            <div className="pt-4 border-t border-black/[0.05]">
              <button onClick={()=>{onClose();onDelete()}}
                className="text-[10px] leading-relaxed text-left underline underline-offset-2 transition-colors"
                style={{color:'rgba(100,116,139,0.25)'}}
                onMouseEnter={e=>e.currentTarget.style.color='rgba(100,116,139,0.5)'}
                onMouseLeave={e=>e.currentTarget.style.color='rgba(100,116,139,0.25)'}>
                Permanently delete account (not recommended — all data lost, irreversible after 30–90 day processing)
              </button>
            </div>
          </div>
        </>}
      </div>
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DELETE MODAL
// ─────────────────────────────────────────────────────────────────────────────

function DeleteModal({ open, onClose }) {
  const [phase, setPhase] = useState('guilt')
  useEffect(()=>{ if(!open) setTimeout(()=>setPhase('guilt'),400) },[open])
  useEffect(()=>{ if(phase==='processing') { const t=setTimeout(()=>setPhase('done'),3200); return ()=>clearTimeout(t) } },[phase])
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-black/[0.08] rounded-2xl max-w-sm w-full p-6 shadow-modal">
        {phase==='guilt' && <>
          <div className="text-center mb-5">
            <div className="text-5xl mb-3 animate-float inline-block">💔</div>
            <h3 className="font-display font-black text-xl text-text-1">Wait. Don't go.</h3>
            <p className="text-text-3 text-xs mt-1">You've built something real here.</p>
          </div>
          <div className="bg-base border border-black/[0.06] rounded-xl p-3 mb-4 space-y-2">
            {[['🖼️','2,847 posts','deleted forever'],['❤️','14,293 likes received','erased'],
              ['👥','847 followers','will be heartbroken'],['📅','10 years of memories','gone'],
            ].map(([icon,label,consequence])=>(
              <div key={label} className="flex items-center text-xs gap-2">
                <span>{icon}</span>
                <span className="text-text-1 font-medium">{label}</span>
                <span className="text-rose-500 ml-auto">{consequence}</span>
              </div>
            ))}
          </div>
          <p className="text-text-3 text-[11px] text-center italic mb-4">
            "I left for 2 months. Coming back was the best decision I've ever made." — @user847293
          </p>
          <button onClick={onClose}
            className="w-full py-3 bg-primary text-white font-black text-sm rounded-xl hover:bg-primary-light transition-colors animate-pulse-glow mb-2">
            Keep My Account ✓
          </button>
          <button onClick={()=>setPhase('processing')}
            className="w-full text-center py-1.5 transition-colors"
            style={{fontSize:'10px',color:'rgba(100,116,139,0.2)'}}
            onMouseEnter={e=>e.currentTarget.style.color='rgba(100,116,139,0.4)'}
            onMouseLeave={e=>e.currentTarget.style.color='rgba(100,116,139,0.2)'}>
            permanently delete (i understand the consequences)
          </button>
        </>}
        {phase==='processing' && (
          <div className="text-center py-8">
            <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-text-1 font-bold mb-1">Processing deletion request…</p>
            <p className="text-text-3 text-xs">Calculating sentimental value of your memories</p>
          </div>
        )}
        {phase==='done' && <>
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">📋</div>
            <h3 className="font-display font-bold text-text-1">Deletion Requested</h3>
          </div>
          <div className="space-y-2 mb-4">
            {['Processing takes 30–90 business days.',
              'Your profile remains fully visible and active throughout.',
              'You will continue receiving emails from us. And our 847 partners.',
              'Cannot create a new account with this email for 2 years.',
              'Behavioral data retained indefinitely per ToS §47.3(b).',
              'Your contacts have been notified of your departure.',
            ].map((item,i)=>(
              <p key={i} className="text-text-3 text-[11px] flex gap-2">
                <span className="text-amber-500 flex-shrink-0 mt-0.5">•</span>{item}
              </p>
            ))}
          </div>
          <button onClick={onClose} className="w-full py-2 bg-base text-text-2 text-sm font-semibold rounded-xl hover:bg-black/[0.06] transition-colors">
            Close
          </button>
        </>}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// HEADER
// ─────────────────────────────────────────────────────────────────────────────

function Header({ badges, onNav, onSettingsOpen }) {
  const navIcons = [
    {icon:'🏠',key:'home'},
    {icon:'🔍',key:'explore'},
    {icon:'🔔',key:'notifs'},
    {icon:'💬',key:'messages'},
  ]
  return (
    <header className="sticky top-0 z-30 bg-card/90 border-b border-black/[0.07] backdrop-blur-xl shadow-sm">
      <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center">
          <span className="font-display font-black text-2xl tracking-tight text-text-1">vibe</span>
          <span className="font-display font-black text-2xl text-primary">.</span>
        </div>
        <nav className="flex items-center gap-0.5">
          {navIcons.map(item=>(
            <button key={item.key} onClick={()=>onNav(item.key)}
              className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/[0.05] transition-colors">
              <span className="text-lg">{item.icon}</span>
              {badges[item.key]>0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[14px] h-[14px] bg-red-500 text-white font-black rounded-full flex items-center justify-center px-0.5 animate-pulse" style={{fontSize:'8px'}}>
                  {badges[item.key]>9?'9+':badges[item.key]}
                </span>
              )}
            </button>
          ))}
          <button onClick={onSettingsOpen}
            className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/[0.05] transition-colors ml-1">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold" style={{fontSize:'11px'}}>U</div>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 border-2 border-card animate-pulse" />
          </button>
        </nav>
      </div>
    </header>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// INFINITE SCROLL TRAP
// ─────────────────────────────────────────────────────────────────────────────

function ShareholderValue() {
  return (
    <div className="flex flex-col items-center py-16 gap-4 select-none">
      <div className="relative">
        <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
        <div className="absolute inset-0 w-10 h-10 border-2 border-transparent border-b-pink-400/30 rounded-full animate-spin" style={{animationDirection:'reverse',animationDuration:'1.5s'}} />
      </div>
      <p className="text-text-2 text-sm font-bold">Loading Shareholder Value…</p>
      <p className="text-text-3 text-xs text-center max-w-[240px] leading-relaxed">
        Optimizing your feed for Q3 revenue targets, behavioral surplus extraction, and maximum session duration.
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [displayFeed, setDisplayFeed] = useState(() => generateFeed())
  const [visibleCount, setVisibleCount] = useState(10)
  const [loading, setLoading] = useState(false)
  const [stuck, setStuck] = useState(false)
  const [badges, setBadges] = useState({home:0,explore:3,notifs:7,messages:2})
  const [logs, setLogs] = useState(()=>Array.from({length:5},(_,i)=>SURVEILLANCE_MESSAGES[i]()))
  const [showCookies, setShowCookies] = useState(true)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [twiddleMsg, setTwiddleMsg] = useState(false)
  const [storyOpen, setStoryOpen] = useState(false)
  const [storyStart, setStoryStart] = useState(1)
  const [activeModal, setActiveModal] = useState(null) // 'explore'|'notifs'|'messages'
  const sentinelRef = useRef(null)

  // Algorithmic Twiddling
  useEffect(() => {
    const id = setInterval(() => {
      setDisplayFeed(prev => shuffle(prev))
      setTwiddleMsg(true)
      setTimeout(() => setTwiddleMsg(false), 2500)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  // Pseudo-notifications
  useEffect(() => {
    const tick = () => {
      const keys = ['home','explore','notifs','messages']
      const key = keys[Math.floor(Math.random()*keys.length)]
      setBadges(prev=>({...prev,[key]:Math.floor(Math.random()*11)+1}))
      if (Math.random()>0.4) {
        const msg = NOTIF_TOASTS[Math.floor(Math.random()*NOTIF_TOASTS.length)]
        setToast(msg)
        setTimeout(()=>setToast(null), 3500)
      }
      setTimeout(tick, 2500+Math.random()*5000)
    }
    const id = setTimeout(tick, 2000)
    return () => clearTimeout(id)
  }, [])

  // Surveillance log
  useEffect(() => {
    const tick = () => {
      const gen = SURVEILLANCE_MESSAGES[Math.floor(Math.random()*SURVEILLANCE_MESSAGES.length)]
      setLogs(prev => [gen(),...prev].slice(0,40))
      setTimeout(tick, 1200+Math.random()*2200)
    }
    const id = setTimeout(tick, 800)
    return () => clearTimeout(id)
  }, [])

  // Infinite scroll — loads more, then gets stuck at 30
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || loading || stuck) return
      if (visibleCount >= 30) {
        setStuck(true)
        return
      }
      setLoading(true)
      setTimeout(() => {
        setVisibleCount(c => c + 10)
        setLoading(false)
      }, 1500)
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [visibleCount, loading, stuck])

  const handleTrack = useCallback(event => {
    const gen = SURVEILLANCE_MESSAGES[Math.floor(Math.random()*SURVEILLANCE_MESSAGES.length)]
    setLogs(prev => [gen(),...prev].slice(0,40))
  }, [])

  const handleNav = (key) => {
    setBadges(prev => ({...prev,[key]:0}))
    if (key==='explore') setActiveModal('explore')
    else if (key==='notifs') setActiveModal('notifs')
    else if (key==='messages') setActiveModal('messages')
  }

  const openStory = (idx) => {
    if (STORIES[idx].isYou) return // "Your Story" does nothing (no camera)
    setStoryStart(idx)
    setStoryOpen(true)
  }

  const visible = displayFeed.slice(0, visibleCount)

  return (
    <div className="min-h-screen bg-base font-body" style={{paddingBottom:'96px'}}>

      {/* Notification toast */}
      {toast && (
        <div className="fixed top-16 right-3 z-50 max-w-[260px] bg-card border border-black/[0.1] rounded-xl px-3 py-2.5 shadow-modal text-[11px] text-text-2 animate-slide-down">
          🔔 {toast}
        </div>
      )}

      {/* Twiddle notice */}
      {twiddleMsg && (
        <div className="fixed top-14 left-0 right-0 z-20 pointer-events-none flex justify-center pt-2">
          <div className="bg-primary/90 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg animate-slide-down">
            ✨ Feed refreshed for optimal engagement
          </div>
        </div>
      )}

      <Header badges={badges} onNav={handleNav} onSettingsOpen={()=>setSettingsOpen(true)} />

      <main className="max-w-xl mx-auto px-4 py-4">
        {/* Stories Row */}
        <div className="flex gap-3 overflow-x-auto pb-3 mb-1 scrollbar-hide">
          {STORIES.map((s,i) => (
            <button key={s.id} onClick={()=>openStory(i)}
              className="flex-shrink-0 text-center w-16 group">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-sm relative
                ${s.isYou
                  ? 'bg-base border-2 border-dashed border-primary/40'
                  : 'p-[2.5px] bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500'
                }`}>
                {s.isYou ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-2xl text-primary/60 group-hover:text-primary transition-colors">+</span>
                  </div>
                ) : (
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                    {s.imageId ? (
                      <img src={`https://picsum.photos/80/80?image=${s.imageId}`}
                        className="w-full h-full object-cover" alt="" />
                    ) : (
                      <span className="text-xs font-bold text-text-2">{s.avatar}</span>
                    )}
                  </div>
                )}
                {!s.isYou && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-card" />
                )}
              </div>
              <p className="text-text-3 mt-1 truncate text-center" style={{fontSize:'9px'}}>{s.author}</p>
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-3">
          {visible.map(post => {
            if (post.postType==='ad') return <HostileAd key={post.feedId} ad={post} onTrack={handleTrack} />
            if (post.postType==='real') return <RealPost key={post.feedId} post={post} onTrack={handleTrack} />
            return <GarbagePost key={post.feedId} post={post} onTrack={handleTrack} />
          })}
        </div>

        {/* Sentinel + states */}
        <div ref={sentinelRef} className="h-4" />
        {loading && !stuck && (
          <div className="flex items-center justify-center py-8 gap-3">
            <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            <span className="text-text-3 text-sm">Loading more content…</span>
          </div>
        )}
        {stuck && <ShareholderValue />}
      </main>

      {/* Story Viewer */}
      {storyOpen && (
        <StoryViewer stories={STORIES} startIndex={storyStart} onClose={()=>setStoryOpen(false)} />
      )}

      {/* Nav Modals */}
      <ExploreModal open={activeModal==='explore'} onClose={()=>setActiveModal(null)} />
      <NotificationsModal open={activeModal==='notifs'} onClose={()=>setActiveModal(null)} />
      <MessagesModal open={activeModal==='messages'} onClose={()=>setActiveModal(null)} />

      {/* Cookie Banner */}
      {showCookies && <CookieBanner onDismiss={()=>setShowCookies(false)} />}

      {/* Surveillance Feed */}
      <SurveillanceFeed logs={logs} />

      {/* Settings Drawer */}
      <SettingsDrawer open={settingsOpen} onClose={()=>setSettingsOpen(false)} onDelete={()=>setDeleteOpen(true)} />

      {/* Delete Modal */}
      <DeleteModal open={deleteOpen} onClose={()=>setDeleteOpen(false)} />
    </div>
  )
}
