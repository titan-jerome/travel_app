import React, {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import {
  Compass,
  Upload,
  Images,
  FileText,
  ClipboardPaste,
  Copy,
  Check,
  CheckCircle2,
  X,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  MapPin,
  Search,
  Loader2,
  Sparkles,
  Star,
  Gem,
  Clock,
  CalendarDays,
  Users,
  Wallet,
  Sun,
  CloudSun,
  Thermometer,
  Utensils,
  BedDouble,
  Train,
  Bus,
  Plane,
  Mountain,
  Waves,
  Wind,
  Landmark,
  Camera,
  Coffee,
  Music,
  Heart,
  ThumbsUp,
  Quote,
  Globe,
  Navigation,
  RotateCcw,
  Pencil,
  Eye,
  Download,
  TrendingUp,
  PartyPopper,
  Trophy,
  Info,
  Trash2,
  Wand2,
  ScanText,
  BadgeCheck,
  Ticket,
  Footprints,
  Bath,
  Sailboat,
  PawPrint,
  DollarSign,
} from "lucide-react";

/* ==========================================================================
   Ramblin — turn group-chat screenshots into a research-backed itinerary.

   This is a single-file, front-end-only app. There are no real APIs: the OCR
   and "live web search" steps are simulated with realistic loaders, and every
   trip is backed by a complete, hand-authored mock scenario so that the data
   flows seamlessly from chat -> research -> comparison -> itinerary.
   ========================================================================== */

/* --------------------------------------------------------------------------
   MOCK DATA — three fully fleshed-out trip scenarios.
   Each one carries its own chat, research, alignment matrix and itinerary so
   the entire downstream experience stays internally consistent.
-------------------------------------------------------------------------- */

const SCENARIOS = [
  {
    id: "kyoto",
    city: "Kyoto",
    region: "Japan",
    emoji: "⛩️",
    channel: "✈️ summer-squad",
    tripTitle: "Kyoto Crew — Temples, Markets & Maples",
    dates: "Aug 9 – Aug 13 · 5 days / 4 nights",
    partySize: "4 travelers",
    accent: "#0f766e",
    candidates: [
      { name: "Tokyo", emoji: "🗼", votes: 1, blurb: "Bigger, brighter, pricier" },
      { name: "Kyoto", emoji: "⛩️", votes: 4, blurb: "Temples, food, easy day trips" },
      { name: "Costa Rica", emoji: "🌴", votes: 1, blurb: "Adventure, but far for the dates" },
    ],
    participants: [
      { name: "Maya", initials: "M", color: "#0f766e", wants: ["Temples & photo spots"] },
      { name: "Jordan", initials: "J", color: "#b45309", wants: ["Cheap street food", "Not too touristy"] },
      { name: "Priya", initials: "P", color: "#7c3aed", wants: ["Nature & hikes", "Slow mornings"] },
      { name: "Liam", initials: "L", color: "#0369a1", wants: ["Good coffee", "One good night out"] },
    ],
    messages: [
      { user: "Maya", time: "9:14 AM", text: "ok i'm manifesting a REAL trip this year. who's in for August? 🙏" },
      { user: "Jordan", time: "9:15 AM", text: "in!! but my wallet is crying so pls nothing bougie 😭 cheap street food >>>" },
      { user: "Priya", time: "9:16 AM", text: "yes finally. i just want some nature + a couple slow mornings, no 6am wakeups 😅" },
      { user: "Liam", time: "9:18 AM", text: "down. only ask: decent coffee and at least ONE good night out lol" },
      { user: "Maya", time: "9:19 AM", text: "i've been DYING to do temples + those crazy photo alleys. Japan??" },
      { user: "Jordan", time: "9:21 AM", text: "Tokyo? or is that too $$$" },
      { user: "Priya", time: "9:22 AM", text: "what about Kyoto, way more chill + bamboo forest + day hikes nearby" },
      { user: "Liam", time: "9:24 AM", text: "Costa Rica was the other one on my list tbh" },
      { user: "Maya", time: "9:26 AM", text: "ok 3-way race: Tokyo 🗼 vs Kyoto ⛩️ vs Costa Rica 🌴" },
      { user: "Jordan", time: "9:27 AM", text: "Kyoto food markets are supposedly cheap AND insane. nishiki?? 🤤" },
      { user: "Priya", time: "9:29 AM", text: "Kyoto gets my vote 🙋‍♀️ temples for Maya, hikes for me" },
      { user: "Liam", time: "9:31 AM", text: "fine fine Kyoto, but i'm holding u all to one karaoke night" },
      { user: "Maya", time: "9:32 AM", text: "KYOTO IT IS ⛩️🎉 someone make a doc before we forget" },
    ],
    research: {
      query: "Kyoto Japan travel guide — top attractions, best time, costs, hidden gems",
      summary:
        "Kyoto, Japan's former imperial capital, packs 1,600+ Buddhist temples, geisha districts and bamboo groves into a compact, walkable city. It pairs deep tradition with a surprisingly affordable food scene and makes an ideal slow-travel base, with easy day trips to Nara, Osaka and the Arashiyama mountains.",
      attractions: [
        { name: "Fushimi Inari Taisha", tag: "Iconic", rating: 4.8, blurb: "Thousands of vermillion torii gates winding up Mt. Inari — go at sunrise to beat the crowds." },
        { name: "Arashiyama Bamboo Grove", tag: "Nature", rating: 4.6, blurb: "Towering bamboo paths, the Iwatayama monkey park and riverside teahouses." },
        { name: "Kinkaku-ji (Golden Pavilion)", tag: "Must-see", rating: 4.7, blurb: "A gold-leaf Zen temple mirrored in a reflecting pond — peak postcard Kyoto." },
        { name: "Nishiki Market", tag: "Food", rating: 4.5, blurb: "'Kyoto's Kitchen': 400m of stalls — soy-milk donuts, tako-tamago, fresh yuba." },
        { name: "Gion District", tag: "Culture", rating: 4.6, blurb: "Lantern-lit lanes where you might glimpse a geiko hurrying to an evening appointment." },
        { name: "Philosopher's Path", tag: "Slow", rating: 4.4, blurb: "A canal-side stroll between temples, dreamy under cherry or maple leaves." },
      ],
      bestTime: {
        window: "Late Mar–Apr & Oct–Nov",
        blurb:
          "Cherry blossoms in early April and fiery maples in November are unreal — but busiest. For your August trip, expect heat and humidity, so front-load temples in the morning and save museums and cafés for midday.",
        temp: "Aug: 24–34°C / 75–93°F",
        crowd: "August is green, lush and festival season (Gozan no Okuribi)",
      },
      costs: {
        level: "Mid / flexible",
        perDay: "$95–150 pp",
        items: [
          { label: "Hostel or ryokan bunk", amount: "$35–55 / night", icon: BedDouble },
          { label: "Ramen / market lunch", amount: "$7–12", icon: Utensils },
          { label: "Temple entry", amount: "$3–6", icon: Landmark },
          { label: "ICOCA transit day", amount: "$6–10", icon: Train },
          { label: "Kaiseki splurge dinner", amount: "$45+", icon: Sparkles },
        ],
      },
      hiddenGems: [
        { name: "Kurama-to-Kibune hike", blurb: "A forested mountain-temple trail ending at riverside dining platforms over a cold stream." },
        { name: "Kichi Kichi Omurice", blurb: "Theatrical chef, silky tornado omelette — book ahead, it's tiny and beloved." },
        { name: "Fushimi sake district", blurb: "Sake breweries and canal boats in southern Kyoto, almost tourist-free midweek." },
      ],
      sources: [
        { name: "japan-guide.com", snippet: "Kyoto is doable in 3–4 days; base yourself near Kyoto Station or Gion." },
        { name: "r/JapanTravel", snippet: "Nishiki Market + Pontocho alley for cheap eats; most temples are cash-only." },
        { name: "TimeOut Kyoto", snippet: "Best maple viewing late Nov; summer evenings = river dining up in Kibune." },
        { name: "Numbeo · cost of living", snippet: "Inexpensive meal ≈ ¥1,000; transit day pass ≈ ¥1,100." },
      ],
    },
    alignmentScore: 91,
    alignment: [
      { person: "Maya", want: "Temples & photo spots", offer: "1,600+ temples; Fushimi Inari & Gion are world-class", verdict: "great" },
      { person: "Jordan", want: "Cheap street food", offer: "Nishiki Market & Pontocho; meals from $7", verdict: "great" },
      { person: "Jordan", want: "Not too touristy", offer: "Big sights get busy, but Fushimi sake & Kurama escape it", verdict: "partial" },
      { person: "Priya", want: "Nature & hikes", offer: "Arashiyama, Kurama–Kibune, Philosopher's Path", verdict: "good" },
      { person: "Priya", want: "Slow mornings", offer: "Café culture + ryokan stays make easy mornings simple", verdict: "good" },
      { person: "Liam", want: "Good coffee", offer: "% Arabica & Weekenders are destination cafés", verdict: "great" },
      { person: "Liam", want: "One good night out", offer: "Pontocho bars + karaoke in Kawaramachi", verdict: "good" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & East Kyoto",
        vibe: "Ease in, temples at golden hour",
        items: [
          { time: "14:00", title: "Check in near Gion", detail: "Drop bags, grab a matcha soft-serve", type: "transit", cost: 0 },
          { time: "15:30", title: "Kiyomizu-dera + Sannenzaka", detail: "Hillside temple & historic lanes", type: "sight", cost: 4 },
          { time: "17:30", title: "Gion at dusk", detail: "Lantern-lit streets, the 'geiko hour'", type: "culture", cost: 0 },
          { time: "19:30", title: "Pontocho alley dinner", detail: "Riverside izakaya hopping", type: "food", cost: 18 },
        ],
      },
      {
        day: 2,
        title: "Torii Gates & Markets",
        vibe: "Early start, big payoff",
        items: [
          { time: "06:30", title: "Fushimi Inari at sunrise", detail: "Beat the crowds up the torii path", type: "sight", cost: 0 },
          { time: "09:30", title: "Coffee at % Arabica", detail: "Liam-approved pour-over", type: "food", cost: 5 },
          { time: "11:00", title: "Nishiki Market grazing", detail: "Snack lunch across the stalls", type: "food", cost: 12 },
          { time: "14:00", title: "Nijo Castle", detail: "Nightingale floors & gardens", type: "culture", cost: 6 },
          { time: "20:00", title: "Karaoke, Kawaramachi", detail: "Liam's one-night-out promise", type: "activity", cost: 20 },
        ],
      },
      {
        day: 3,
        title: "Arashiyama & Nature",
        vibe: "Bamboo, monkeys, river",
        items: [
          { time: "08:30", title: "Bamboo Grove", detail: "Quiet before the tour buses", type: "nature", cost: 0 },
          { time: "10:00", title: "Iwatayama Monkey Park", detail: "Hilltop views over the city", type: "nature", cost: 4 },
          { time: "12:30", title: "Yudofu riverside lunch", detail: "Kyoto-style tofu by the water", type: "food", cost: 15 },
          { time: "15:00", title: "Tenryu-ji + Philosopher's Path", detail: "Garden temple & slow canal walk", type: "nature", cost: 5 },
          { time: "18:30", title: "Ryokan dinner & onsen", detail: "Priya's slow-evening reset", type: "rest", cost: 40 },
        ],
      },
      {
        day: 4,
        title: "Nara Day Trip & Farewell",
        vibe: "Deer, mochi, last bites",
        items: [
          { time: "09:00", title: "Train to Nara", detail: "Todai-ji & the deer park", type: "sight", cost: 9 },
          { time: "13:00", title: "Naramachi sweets", detail: "Fresh-pounded mochi + matcha", type: "food", cost: 8 },
          { time: "16:00", title: "Kichi Kichi omurice", detail: "Back in Kyoto — booked ahead", type: "food", cost: 14 },
          { time: "19:00", title: "Fushimi sake tasting", detail: "Tourist-free send-off", type: "activity", cost: 16 },
        ],
      },
    ],
  },

  {
    id: "lisbon",
    city: "Lisbon",
    region: "Portugal",
    emoji: "🚋",
    channel: "🌍 europe-or-bust",
    tripTitle: "Lisbon Long-Weekend — Tiles, Trams & Sunsets",
    dates: "Oct 2 – Oct 6 · 5 days / 4 nights",
    partySize: "4 travelers",
    accent: "#0f766e",
    candidates: [
      { name: "Barcelona", emoji: "🏛️", votes: 1, blurb: "Great, but everyone's been" },
      { name: "Santorini", emoji: "🇬🇷", votes: 1, blurb: "Stunning yet pricey & tiny" },
      { name: "Lisbon", emoji: "🚋", votes: 4, blurb: "Cheap, walkable, sunset-rich" },
    ],
    participants: [
      { name: "Sarah", initials: "S", color: "#db2777", wants: ["Beach days", "Sunset views"] },
      { name: "John", initials: "J", color: "#b45309", wants: ["Cheap food & wine", "Live music"] },
      { name: "Mei", initials: "M", color: "#0f766e", wants: ["Walkable old town", "Art & tiles"] },
      { name: "Dre", initials: "D", color: "#4338ca", wants: ["Day trips", "Cafés to work from"] },
    ],
    messages: [
      { user: "Sarah", time: "8:02 PM", text: "europe trip this fall? i NEED beach + a good sunset 🌅" },
      { user: "John", time: "8:03 PM", text: "as long as food + wine is cheap i'm so there 🍷 broke after the move lol" },
      { user: "Mei", time: "8:05 PM", text: "i want a cute walkable old town, tiles, little museums 🎨" },
      { user: "Dre", time: "8:06 PM", text: "can it have good cafés? i might work a couple mornings + want easy day trips" },
      { user: "Sarah", time: "8:08 PM", text: "options: Barcelona? Santorini? Lisbon?" },
      { user: "John", time: "8:09 PM", text: "Santorini is stunning but $$$ and tiny" },
      { user: "Mei", time: "8:10 PM", text: "Lisbon!! trams, azulejo tiles, miradouros for ur sunsets sarah 😌" },
      { user: "Dre", time: "8:12 PM", text: "lisbon has the Sintra day trip + insane pastéis... kinda sold" },
      { user: "Sarah", time: "8:13 PM", text: "is there actual beach tho 🏖️" },
      { user: "Mei", time: "8:14 PM", text: "Cascais + Costa da Caparica are like 30–40 min out" },
      { user: "John", time: "8:15 PM", text: "wine + grilled sardines for basically nothing... LISBON" },
      { user: "Sarah", time: "8:16 PM", text: "ok Lisbon wins, but we're chasing one PERFECT sunset minimum 🌇" },
      { user: "Dre", time: "8:17 PM", text: "logging it. someone reserve a pastel de nata quota for me" },
    ],
    research: {
      query: "Lisbon Portugal travel guide — top attractions, best time, costs, hidden gems",
      summary:
        "Lisbon drapes across seven hills above the Tagus, mixing pastel facades, azulejo tiles and rattling yellow trams with a buzzing, budget-friendly food scene. Hilltop miradouros deliver the sunsets, Sintra and Cascais make for easy day trips, and grilled sardines with vinho verde rarely top a few euros.",
      attractions: [
        { name: "Belém (Jerónimos + Tower)", tag: "Must-see", rating: 4.7, blurb: "Manueline masterpieces and the original Pastéis de Belém since 1837." },
        { name: "Alfama & Tram 28", tag: "Iconic", rating: 4.6, blurb: "Medieval lanes, fado drifting from doorways, the classic yellow-tram climb." },
        { name: "Miradouro da Senhora do Monte", tag: "Sunset", rating: 4.8, blurb: "The highest viewpoint — castle, river and rooftops glowing at golden hour." },
        { name: "Time Out Market", tag: "Food", rating: 4.5, blurb: "Dozens of top Lisbon chefs under one roof — come hungry and share everything." },
        { name: "LX Factory", tag: "Culture", rating: 4.4, blurb: "A converted industrial complex of bookshops, murals, brunch and rooftop bars." },
        { name: "São Jorge Castle", tag: "Views", rating: 4.5, blurb: "Moorish ramparts with peacocks and the best panorama over the Baixa." },
      ],
      bestTime: {
        window: "May–Jun & Sep–Oct",
        blurb:
          "Shoulder season means warm sun, swimmable sea and far thinner crowds than August. Your early-October timing still hits the low-20s°C with cheaper flights and golden light for those miradouro sunsets.",
        temp: "Oct: 16–24°C / 61–75°F",
        crowd: "Sep–Oct: pleasant, noticeably fewer tour groups",
      },
      costs: {
        level: "Budget-friendly",
        perDay: "$70–120 pp",
        items: [
          { label: "Guesthouse bed", amount: "$30–50 / night", icon: BedDouble },
          { label: "Pastel de nata", amount: "$1.50", icon: Coffee },
          { label: "Sardines + wine lunch", amount: "$10–14", icon: Utensils },
          { label: "Tram / metro day", amount: "$7", icon: Train },
          { label: "Sintra day trip", amount: "$20", icon: Landmark },
        ],
      },
      hiddenGems: [
        { name: "Pensão Amor", blurb: "A former brothel turned plush bar — velvet rooms and live jazz off Cais do Sodré." },
        { name: "Cervejaria Ramiro", blurb: "Legendary seafood: garlic prawns, percebes, then a steak sandwich to finish. Order, repeat." },
        { name: "Costa da Caparica sunset", blurb: "Locals' beach across the bridge — surf, seafood shacks and a true ocean sunset for Sarah." },
      ],
      sources: [
        { name: "lonelyplanet.com", snippet: "Base in Baixa/Chiado; ride Tram 28 early to skip the crush." },
        { name: "r/travel", snippet: "Time Out Market is touristy but genuinely great; Ramiro for seafood." },
        { name: "Skyscanner", snippet: "Sep–Oct fares to LIS drop ~30% vs peak summer." },
        { name: "Numbeo · cost of living", snippet: "Inexpensive meal ≈ €9; transit pass ≈ €6.80 / day." },
      ],
    },
    alignmentScore: 94,
    alignment: [
      { person: "Sarah", want: "Beach days", offer: "Cascais & Costa da Caparica, 30–40 min by train/ferry", verdict: "good" },
      { person: "Sarah", want: "Sunset views", offer: "Miradouros + Caparica deliver nightly golden hour", verdict: "great" },
      { person: "John", want: "Cheap food & wine", offer: "Sardines + vinho verde ~€10; pastéis €1.50", verdict: "great" },
      { person: "John", want: "Live music", offer: "Fado houses in Alfama; jazz at Pensão Amor", verdict: "good" },
      { person: "Mei", want: "Walkable old town", offer: "Alfama & Baixa are dense, hilly and hugely walkable", verdict: "great" },
      { person: "Mei", want: "Art & tiles", offer: "Azulejo Museum, LX Factory murals, tiled facades citywide", verdict: "great" },
      { person: "Dre", want: "Day trips", offer: "Sintra, Cascais, Óbidos all under an hour", verdict: "great" },
      { person: "Dre", want: "Cafés to work from", offer: "Copenhagen Coffee Lab, Fábrica — strong café scene", verdict: "good" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Hills & First Sunset",
        vibe: "Get your bearings up high",
        items: [
          { time: "13:00", title: "Check in, Chiado", detail: "Central, walkable base", type: "transit", cost: 0 },
          { time: "14:30", title: "Ride Tram 28", detail: "Rattle through Alfama", type: "sight", cost: 3 },
          { time: "16:30", title: "São Jorge Castle", detail: "Ramparts & peacocks", type: "views", cost: 11 },
          { time: "18:30", title: "Senhora do Monte sunset", detail: "Sarah's golden hour", type: "sight", cost: 0 },
          { time: "20:00", title: "Fado dinner, Alfama", detail: "Soulful live singing", type: "food", cost: 22 },
        ],
      },
      {
        day: 2,
        title: "Belém & the River",
        vibe: "Monuments + custard tarts",
        items: [
          { time: "09:30", title: "Jerónimos Monastery", detail: "Manueline showpiece", type: "culture", cost: 10 },
          { time: "11:00", title: "Pastéis de Belém", detail: "The original, 1837", type: "food", cost: 4 },
          { time: "12:30", title: "Belém Tower + MAAT", detail: "Riverside landmark & art", type: "sight", cost: 8 },
          { time: "16:00", title: "LX Factory", detail: "Murals, bookshops, coffee", type: "activity", cost: 6 },
          { time: "20:00", title: "Time Out Market feast", detail: "Chef stalls, share it all", type: "food", cost: 20 },
        ],
      },
      {
        day: 3,
        title: "Sintra Day Trip",
        vibe: "Palaces in the clouds",
        items: [
          { time: "08:40", title: "Train to Sintra", detail: "40 min from Rossio", type: "transit", cost: 5 },
          { time: "10:00", title: "Pena Palace + gardens", detail: "Candy-colored hilltop", type: "sight", cost: 16 },
          { time: "13:00", title: "Quinta da Regaleira", detail: "Initiation wells & grottoes", type: "sight", cost: 13 },
          { time: "15:30", title: "Travesseiros in town", detail: "Sintra pastry break", type: "food", cost: 12 },
          { time: "19:00", title: "Cais do Sodré bars", detail: "Back in Lisbon for drinks", type: "activity", cost: 15 },
        ],
      },
      {
        day: 4,
        title: "Beach & Farewell",
        vibe: "Sand, seafood, send-off",
        items: [
          { time: "10:00", title: "Train to Cascais", detail: "Seaside town morning", type: "transit", cost: 5 },
          { time: "11:00", title: "Beach & boardwalk", detail: "Swim and stroll", type: "beach", cost: 0 },
          { time: "14:00", title: "Seafood lunch", detail: "Ramiro-style prawns", type: "food", cost: 24 },
          { time: "18:30", title: "Costa da Caparica sunset", detail: "Sarah's perfect-sunset promise", type: "sight", cost: 0 },
          { time: "20:30", title: "Pensão Amor nightcap", detail: "Velvet rooms & jazz", type: "activity", cost: 14 },
        ],
      },
    ],
  },

  {
    id: "costarica",
    city: "Costa Rica",
    region: "Arenal & Manuel Antonio",
    emoji: "🌴",
    channel: "🌴 adventure-fund",
    tripTitle: "Costa Rica — Volcanoes, Sloths & Surf",
    dates: "Dec 6 – Dec 11 · 6 days / 5 nights",
    partySize: "4 travelers",
    accent: "#0f766e",
    candidates: [
      { name: "Bali", emoji: "🛕", votes: 1, blurb: "Dreamy, but far for 8 days" },
      { name: "Tulum", emoji: "🏝️", votes: 1, blurb: "Pricey & crowded lately" },
      { name: "Costa Rica", emoji: "🌴", votes: 4, blurb: "Two coasts, wild nature, great value" },
    ],
    participants: [
      { name: "Ben", initials: "B", color: "#15803d", wants: ["Adrenaline & adventure", "Wildlife"] },
      { name: "Chloe", initials: "C", color: "#0d9488", wants: ["Beach + yoga", "Wellness"] },
      { name: "Marcus", initials: "M", color: "#c2410c", wants: ["Value for money", "Local food"] },
      { name: "Nina", initials: "N", color: "#7c3aed", wants: ["Off the beaten path", "Great photos"] },
    ],
    messages: [
      { user: "Ben", time: "7:41 AM", text: "winter escape?? i want ADVENTURE. ziplines, volcanoes, the works 🌋" },
      { user: "Chloe", time: "7:43 AM", text: "as long as there's beach + yoga somewhere i'm in 🧘‍♀️🏝️" },
      { user: "Marcus", time: "7:45 AM", text: "i'll go anywhere with good cheap food that's actually worth the $$" },
      { user: "Nina", time: "7:46 AM", text: "i want somewhere photogenic + a lil off the beaten path 📸" },
      { user: "Ben", time: "7:48 AM", text: "Costa Rica vs Bali vs Tulum?" },
      { user: "Marcus", time: "7:49 AM", text: "Tulum got expensive + crowded i hear" },
      { user: "Chloe", time: "7:51 AM", text: "Bali is sooo far for our 8 days tho 😩" },
      { user: "Nina", time: "7:52 AM", text: "Costa Rica = cloud forests, sloths, two coasts. pura vida 🦥" },
      { user: "Ben", time: "7:53 AM", text: "Arenal volcano + zipline + whitewater?? YES" },
      { user: "Chloe", time: "7:55 AM", text: "Nosara / Santa Teresa are literally yoga+surf towns 🌊" },
      { user: "Marcus", time: "7:56 AM", text: "casados for a few bucks + nature is mostly free... sold" },
      { user: "Nina", time: "7:57 AM", text: "Costa Rica it is 🇨🇷 sloth count goal: 5" },
      { user: "Ben", time: "7:58 AM", text: "logging it. pura vida babyyy 🤙" },
    ],
    research: {
      query: "Costa Rica travel guide — Arenal & Manuel Antonio: attractions, best time, costs, hidden gems",
      summary:
        "Costa Rica crams cloud forests, active volcanoes and two coastlines into a country the size of West Virginia, with ~28% of its land protected. A classic loop pairs adventure around Arenal / La Fortuna with wildlife and beaches at Manuel Antonio — all on a famously easygoing 'pura vida' budget.",
      attractions: [
        { name: "Arenal Volcano & La Fortuna", tag: "Adventure", rating: 4.8, blurb: "Hike old lava trails, then soak in natural hot springs under the cone." },
        { name: "Monteverde Cloud Forest", tag: "Nature", rating: 4.7, blurb: "Misty canopy walkways, hanging bridges and the country's best ziplines." },
        { name: "Manuel Antonio NP", tag: "Wildlife", rating: 4.6, blurb: "Sloths, monkeys and toucans on jungle trails that spill onto white-sand beaches." },
        { name: "La Fortuna Waterfall", tag: "Iconic", rating: 4.6, blurb: "A 70m cascade into an emerald pool — 500 steps down and very worth it." },
        { name: "Río Celeste", tag: "Hidden", rating: 4.7, blurb: "A surreal turquoise river inside Tenorio Volcano park — a real off-trail win." },
        { name: "Santa Teresa / Nosara", tag: "Beach", rating: 4.5, blurb: "Surf breaks, sunset bonfires and a deep yoga + wellness scene." },
      ],
      bestTime: {
        window: "Dec–Apr (dry season)",
        blurb:
          "Your December timing is ideal: the dry season means sunny days, easier wildlife spotting and reliable beach weather. It's lush right after the green season — just book Arenal stays and hot springs a little ahead.",
        temp: "Dec: 22–31°C / 72–88°F",
        crowd: "Dec–Apr: peak but gorgeous; reserve Arenal early",
      },
      costs: {
        level: "Mid / great value",
        perDay: "$80–140 pp",
        items: [
          { label: "Cabina or hostel", amount: "$30–50 / night", icon: BedDouble },
          { label: "Casado lunch", amount: "$6–9", icon: Utensils },
          { label: "National park entry", amount: "$16", icon: Mountain },
          { label: "Zipline canopy tour", amount: "$50", icon: Wind },
          { label: "Shared shuttle hop", amount: "$25–55", icon: Bus },
        ],
      },
      hiddenGems: [
        { name: "Río Celeste hike", blurb: "The turquoise waterfall most tour buses skip — go early before the color flattens." },
        { name: "Bijagua sloth sanctuary", blurb: "Community-run, tiny groups, near-guaranteed wild sloths off the gringo trail." },
        { name: "El Avión, Manuel Antonio", blurb: "Drinks inside a real 1954 cargo-plane wreck on a jungle ridge at sunset." },
      ],
      sources: [
        { name: "Lonely Planet Costa Rica", snippet: "8 days: 3 nights La Fortuna, 1 Monteverde, 3 Manuel Antonio." },
        { name: "r/CostaRica", snippet: "Shared shuttles > public buses for time; book Arenal hot springs ahead." },
        { name: "TripAdvisor", snippet: "Manuel Antonio: hire a guide with a scope — you'll see 10x the wildlife." },
        { name: "Numbeo · cost of living", snippet: "Casado ≈ $7; domestic shuttle ≈ $30–55 between hubs." },
      ],
    },
    alignmentScore: 93,
    alignment: [
      { person: "Ben", want: "Adrenaline & adventure", offer: "Ziplines, whitewater & volcano hikes around Arenal/Monteverde", verdict: "great" },
      { person: "Ben", want: "Wildlife", offer: "Sloths, monkeys & toucans in Manuel Antonio & Bijagua", verdict: "great" },
      { person: "Chloe", want: "Beach + yoga", offer: "Santa Teresa & Nosara surf-yoga towns; Manuel Antonio beaches", verdict: "great" },
      { person: "Chloe", want: "Wellness", offer: "Hot springs, jungle spas, daily drop-in yoga", verdict: "good" },
      { person: "Marcus", want: "Value for money", offer: "Casados ~$7 and most nature is low-cost — strong $/experience", verdict: "good" },
      { person: "Marcus", want: "Local food", offer: "Gallo pinto, casados, ceviche and fresh fruit everywhere", verdict: "great" },
      { person: "Nina", want: "Off the beaten path", offer: "Río Celeste & Bijagua dodge the crowds", verdict: "good" },
      { person: "Nina", want: "Great photos", offer: "Volcano, turquoise rivers, sloths — endlessly photogenic", verdict: "great" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Land & La Fortuna",
        vibe: "Volcano on the horizon",
        items: [
          { time: "11:00", title: "Arrive SJO → shuttle", detail: "Transfer to La Fortuna", type: "transit", cost: 50 },
          { time: "16:00", title: "Check in & town stroll", detail: "Soda lunch, settle in", type: "rest", cost: 0 },
          { time: "17:30", title: "Arenal hot springs", detail: "Soak under the cone", type: "activity", cost: 35 },
          { time: "19:30", title: "Casado dinner", detail: "Marcus's cheap-eats win", type: "food", cost: 8 },
        ],
      },
      {
        day: 2,
        title: "Arenal Adventure",
        vibe: "Adrenaline day",
        items: [
          { time: "07:30", title: "Lava trail hike", detail: "Old 1968 flow + viewpoints", type: "nature", cost: 16 },
          { time: "11:00", title: "La Fortuna Waterfall", detail: "500 steps to the pool", type: "sight", cost: 18 },
          { time: "14:30", title: "Whitewater rafting", detail: "Río Balsa, Ben's pick", type: "activity", cost: 65 },
          { time: "19:00", title: "Pizza + cervezas", detail: "Earned it", type: "food", cost: 12 },
        ],
      },
      {
        day: 3,
        title: "Río Celeste Detour",
        vibe: "Off the beaten path",
        items: [
          { time: "07:00", title: "Drive to Tenorio NP", detail: "Nina's hidden-gem day", type: "transit", cost: 20 },
          { time: "09:00", title: "Río Celeste hike", detail: "Turquoise waterfall", type: "nature", cost: 12 },
          { time: "13:00", title: "Bijagua sloth sanctuary", detail: "Wild sloths, tiny groups", type: "wildlife", cost: 25 },
          { time: "17:00", title: "Transfer to the coast", detail: "Toward Manuel Antonio", type: "transit", cost: 55 },
        ],
      },
      {
        day: 4,
        title: "Manuel Antonio Wildlife",
        vibe: "Sloths & sand",
        items: [
          { time: "07:00", title: "Manuel Antonio NP", detail: "Guided trail with a scope", type: "wildlife", cost: 40 },
          { time: "12:30", title: "Beach picnic", detail: "Nap under the palms", type: "beach", cost: 0 },
          { time: "15:00", title: "Catamaran + snorkel", detail: "Sunset sail offshore", type: "activity", cost: 75 },
          { time: "19:30", title: "El Avión drinks", detail: "Inside a real cargo plane", type: "food", cost: 18 },
        ],
      },
      {
        day: 5,
        title: "Surf, Yoga & Farewell",
        vibe: "Pura vida wind-down",
        items: [
          { time: "07:00", title: "Sunrise yoga", detail: "Chloe's wellness morning", type: "activity", cost: 15 },
          { time: "09:00", title: "Beginner surf lesson", detail: "Catch a few whitewash waves", type: "activity", cost: 45 },
          { time: "13:00", title: "Ceviche + casado", detail: "Last great local lunch", type: "food", cost: 10 },
          { time: "16:00", title: "Quepos café crawl", detail: "Souvenirs & cortados", type: "activity", cost: 8 },
          { time: "18:00", title: "Shuttle to SJO", detail: "One final sunset en route", type: "transit", cost: 55 },
        ],
      },
    ],
  },
];

/* Dictionary used to "detect" destinations inside the (editable) transcript. */
const KNOWN_PLACES = [
  { name: "Tokyo", emoji: "🗼" },
  { name: "Kyoto", emoji: "⛩️" },
  { name: "Osaka", emoji: "🏯" },
  { name: "Nara", emoji: "🦌" },
  { name: "Costa Rica", emoji: "🌴" },
  { name: "Bali", emoji: "🛕" },
  { name: "Tulum", emoji: "🏝️" },
  { name: "Lisbon", emoji: "🚋" },
  { name: "Barcelona", emoji: "🏛️" },
  { name: "Santorini", emoji: "🇬🇷" },
  { name: "Sintra", emoji: "🏰" },
  { name: "Cascais", emoji: "🏖️" },
  { name: "Arenal", emoji: "🌋" },
  { name: "Manuel Antonio", emoji: "🦥" },
  { name: "Monteverde", emoji: "🌫️" },
];

/* --------------------------------------------------------------------------
   Small pure helpers
-------------------------------------------------------------------------- */

const cx = (...parts) => parts.filter(Boolean).join(" ");

const STEPS = [
  { key: "upload", label: "Upload", icon: Upload },
  { key: "parsing", label: "Parse", icon: ScanText },
  { key: "research", label: "Research", icon: Search },
  { key: "comparison", label: "Compare", icon: BadgeCheck },
  { key: "itinerary", label: "Itinerary", icon: CalendarDays },
];

const VERDICTS = {
  great: { label: "Great match", icon: CheckCircle2, text: "text-emerald-700", bg: "bg-emerald-50", ring: "ring-emerald-600/20", bar: "#059669", score: 100 },
  good: { label: "Good fit", icon: ThumbsUp, text: "text-teal-700", bg: "bg-teal-50", ring: "ring-teal-600/20", bar: "#0d9488", score: 78 },
  partial: { label: "Partial", icon: Info, text: "text-amber-700", bg: "bg-amber-50", ring: "ring-amber-600/20", bar: "#d97706", score: 52 },
};

const TYPE_ICONS = {
  food: Utensils,
  sight: Landmark,
  culture: Camera,
  nature: Mountain,
  wildlife: PawPrint,
  activity: Sparkles,
  rest: Bath,
  transit: Bus,
  views: Eye,
  beach: Waves,
};

const TYPE_TINT = {
  food: "#b45309",
  sight: "#0f766e",
  culture: "#7c3aed",
  nature: "#15803d",
  wildlife: "#a16207",
  activity: "#db2777",
  rest: "#0369a1",
  transit: "#57534e",
  views: "#0d9488",
  beach: "#0891b2",
};

function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pickScenario(seed) {
  if (!seed) return SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
  return SCENARIOS[hashString(seed) % SCENARIOS.length];
}

function detectPlaces(markdown) {
  if (!markdown) return [];
  const lower = markdown.toLowerCase();
  return KNOWN_PLACES.filter((p) => lower.includes(p.name.toLowerCase()));
}

function totalActivities(scenario) {
  return scenario.itinerary.reduce(
    (sum, day) => sum + day.items.reduce((d, it) => d + (it.cost || 0), 0),
    0
  );
}

function buildTranscriptMarkdown(scenario, sourceLabel) {
  const lines = [];
  lines.push("# Group Chat Transcript");
  lines.push("");
  lines.push(`**Channel:** ${scenario.channel}  `);
  lines.push(`**Source:** ${sourceLabel}  `);
  lines.push(`**Participants:** ${scenario.participants.map((p) => p.name).join(", ")}`);
  lines.push("");
  lines.push("---");
  lines.push("");
  scenario.messages.forEach((m) => {
    lines.push(`**${m.user}** · *${m.time}*  `);
    lines.push(m.text);
    lines.push("");
  });
  return lines.join("\n");
}

function buildItineraryMarkdown(scenario) {
  const L = [];
  L.push(`# ${scenario.tripTitle}`);
  L.push("");
  L.push(`**${scenario.city}, ${scenario.region}** · ${scenario.dates} · ${scenario.partySize}`);
  L.push("");
  L.push(`> ${scenario.research.summary}`);
  L.push("");
  L.push("## ✈️ Why this trip fits the crew");
  L.push("");
  scenario.alignment.forEach((a) => {
    const mark = a.verdict === "partial" ? "🟡" : "✅";
    L.push(`- ${mark} **${a.person} — ${a.want}** → ${a.offer}`);
  });
  L.push("");
  L.push(`**Group alignment score: ${scenario.alignmentScore}%**`);
  L.push("");
  L.push("## 🗺️ The Itinerary");
  scenario.itinerary.forEach((d) => {
    L.push("");
    L.push(`### Day ${d.day} — ${d.title}`);
    L.push(`_${d.vibe}_`);
    L.push("");
    d.items.forEach((it) => {
      const cost = it.cost > 0 ? ` _(~$${it.cost} pp)_` : " _(free)_";
      L.push(`- **${it.time}** ${it.title} — ${it.detail}${cost}`);
    });
  });
  L.push("");
  L.push("## 💰 Budget snapshot");
  L.push(`- Daily estimate: **${scenario.research.costs.perDay}** (${scenario.research.costs.level})`);
  L.push(`- Planned activities: **~$${totalActivities(scenario)} pp** across ${scenario.itinerary.length} days`);
  L.push("");
  L.push("---");
  L.push("_Generated with Ramblin 🧭 — group chats into great trips._");
  return L.join("\n");
}

function formatBytes(bytes) {
  if (!bytes) return "";
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

/* --------------------------------------------------------------------------
   Reusable UI atoms
-------------------------------------------------------------------------- */

function Logo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <span
        className="grid h-9 w-9 place-items-center rounded-xl text-white shadow-sm"
        style={{ backgroundImage: "linear-gradient(135deg,#0d9488,#0f766e)" }}
      >
        <Compass className="h-5 w-5" strokeWidth={2.4} />
      </span>
      <div className="leading-none">
        <div className="font-display text-xl font-semibold tracking-tight text-stone-800">
          Ramblin
        </div>
        <div className="text-[11px] font-medium text-stone-400">
          group chats → great trips
        </div>
      </div>
    </div>
  );
}

function Stepper({ current }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {STEPS.map((step, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        const Icon = done ? Check : step.icon;
        return (
          <React.Fragment key={step.key}>
            <div className="flex items-center gap-2">
              <span
                className={cx(
                  "grid h-8 w-8 place-items-center rounded-full ring-1 transition-colors duration-300",
                  active && "bg-teal-700 text-white ring-teal-700",
                  done && "bg-emerald-100 text-emerald-700 ring-emerald-200",
                  !active && !done && "bg-white text-stone-400 ring-stone-200"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2.4} />
              </span>
              <span
                className={cx(
                  "hidden text-xs font-semibold sm:inline",
                  active ? "text-stone-800" : "text-stone-400"
                )}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={cx(
                  "h-px w-4 sm:w-8 transition-colors duration-300",
                  done ? "bg-emerald-300" : "bg-stone-200"
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function SectionHeading({ icon: Icon, eyebrow, title, subtitle }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700 ring-1 ring-teal-600/15">
          {Icon && <Icon className="h-3.5 w-3.5" />}
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-2xl font-semibold tracking-tight text-stone-800 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-stone-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Avatar({ person, size = 36 }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-semibold text-white shadow-sm ring-2 ring-white"
      style={{
        backgroundColor: person.color,
        width: size,
        height: size,
        fontSize: size * 0.4,
      }}
      title={person.name}
    >
      {person.initials}
    </span>
  );
}

function PrimaryButton({ children, onClick, disabled, icon: Icon, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200",
        "bg-teal-700 hover:bg-teal-800 active:scale-[0.98]",
        "disabled:cursor-not-allowed disabled:bg-stone-300 disabled:shadow-none"
      )}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        Icon && <Icon className="h-4 w-4" />
      )}
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, icon: Icon }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-600 shadow-sm transition-all duration-200 hover:border-stone-300 hover:text-stone-800 active:scale-[0.98]"
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}

function VerdictBadge({ verdict }) {
  const v = VERDICTS[verdict];
  const Icon = v.icon;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        v.bg,
        v.text,
        v.ring
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {v.label}
    </span>
  );
}

/* --------------------------------------------------------------------------
   STAGE 1 — Upload
-------------------------------------------------------------------------- */

function UploadStage({ onIngest }) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [mode, setMode] = useState("images"); // images | text
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const addFiles = useCallback((fileList) => {
    const incoming = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (incoming.length === 0) {
      setError("Those didn't look like images — try PNG or JPG screenshots.");
      return;
    }
    setError("");
    setFiles((prev) => [...prev, ...incoming].slice(0, 8));
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  const removeFile = (idx) => setFiles((prev) => prev.filter((_, i) => i !== idx));

  const canSubmit = mode === "images" ? files.length > 0 : text.trim().length > 0;

  const submit = () => {
    if (mode === "images" && files.length === 0) {
      setError("Add at least one screenshot, or switch to pasting text.");
      return;
    }
    if (mode === "text" && text.trim().length === 0) {
      setError("Paste a chat transcript, or switch to uploading screenshots.");
      return;
    }
    if (mode === "images") {
      const seed = files.map((f) => `${f.name}:${f.size}`).join("|");
      onIngest({
        mode: "images",
        files,
        seed,
        sourceLabel: `${files.length} chat screenshot${files.length > 1 ? "s" : ""} (auto-OCR)`,
      });
    } else {
      onIngest({
        mode: "text",
        files: [],
        seed: text,
        sourceLabel: "Pasted transcript",
      });
    }
  };

  return (
    <div className="animate-fade-up">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: the action */}
        <div>
          <SectionHeading
            icon={Sparkles}
            eyebrow="Step 1 · Upload"
            title="Drop your group chat, we'll plan the trip"
            subtitle="Upload screenshots of the chat where your crew argued about where to go. Ramblin reads them, researches the winning destination, and writes the itinerary."
          />

          {/* Mode toggle */}
          <div className="mb-4 inline-flex rounded-xl bg-stone-100 p-1">
            <button
              onClick={() => setMode("images")}
              className={cx(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all",
                mode === "images" ? "bg-white text-stone-800 shadow-sm" : "text-stone-500 hover:text-stone-700"
              )}
            >
              <Images className="h-4 w-4" /> Screenshots
            </button>
            <button
              onClick={() => setMode("text")}
              className={cx(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all",
                mode === "text" ? "bg-white text-stone-800 shadow-sm" : "text-stone-500 hover:text-stone-700"
              )}
            >
              <ClipboardPaste className="h-4 w-4" /> Paste text
            </button>
          </div>

          {mode === "images" ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
              className={cx(
                "group relative cursor-pointer rounded-2xl border-2 border-dashed bg-white p-8 text-center transition-all duration-200",
                dragging
                  ? "border-teal-500 bg-teal-50/60 scale-[1.01]"
                  : "border-stone-300 hover:border-teal-400 hover:bg-stone-50"
              )}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && addFiles(e.target.files)}
              />
              <span
                className={cx(
                  "mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl transition-colors",
                  dragging ? "bg-teal-600 text-white" : "bg-teal-50 text-teal-700 group-hover:bg-teal-100"
                )}
              >
                <Upload className="h-7 w-7" />
              </span>
              <p className="text-sm font-semibold text-stone-700">
                {dragging ? "Drop to upload" : "Drag & drop chat screenshots"}
              </p>
              <p className="mt-1 text-xs text-stone-400">
                or <span className="font-semibold text-teal-700">browse files</span> · PNG, JPG · up to 8 images
              </p>

              {files.length > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {files.map((file, idx) => (
                    <FileThumb key={idx} file={file} onRemove={() => removeFile(idx)} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={
                  "Paste your chat here, e.g.\n\nSarah: ok where are we actually going this summer 😭\nJohn: somewhere with cheap food pls\nMei: Lisbon?? tiles + sunsets ..."
                }
                rows={9}
                className="w-full resize-none rounded-xl bg-stone-50 p-4 font-mono text-sm leading-relaxed text-stone-700 outline-none ring-1 ring-stone-200 transition focus:bg-white focus:ring-2 focus:ring-teal-500 placeholder:text-stone-400"
              />
              <p className="mt-2 px-1 text-xs text-stone-400">
                Don't have one handy? Any text works — Ramblin will reconstruct a clean transcript.
              </p>
            </div>
          )}

          {error && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 ring-1 ring-amber-600/15">
              <Info className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={submit} disabled={!canSubmit} icon={Wand2}>
              Generate transcript
            </PrimaryButton>
            <button
              onClick={() => onIngest({ mode: "sample", files: [], seed: "", sourceLabel: "Sample chat (demo)" })}
              className="text-sm font-semibold text-stone-500 underline-offset-4 transition hover:text-teal-700 hover:underline"
            >
              or try a sample chat →
            </button>
          </div>
        </div>

        {/* Right: how it works */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-stone-400">
            How Ramblin works
          </p>
          <ol className="space-y-4">
            {[
              { icon: ScanText, title: "Reads the chat", desc: "OCR turns screenshots into clean, editable Markdown." },
              { icon: MapPin, title: "Finds the destination", desc: "Extracts the places your crew debated and who voted." },
              { icon: Search, title: "Researches it live", desc: "Pulls attractions, costs, timing and hidden gems." },
              { icon: BadgeCheck, title: "Matches everyone's wishlist", desc: "Scores how well the place fits each person." },
              { icon: CalendarDays, title: "Writes the itinerary", desc: "A day-by-day plan you can copy or download." },
            ].map((row, i) => (
              <li key={i} className="flex gap-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <row.icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-stone-700">{row.title}</p>
                  <p className="text-xs leading-relaxed text-stone-500">{row.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-xl bg-stone-50 p-3 text-xs leading-relaxed text-stone-500 ring-1 ring-stone-100">
            <span className="font-semibold text-stone-600">Privacy-friendly:</span> everything runs in your browser. No uploads leave this page.
          </div>
        </div>
      </div>
    </div>
  );
}

function FileThumb({ file, onRemove }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <div className="group/thumb relative aspect-square overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200">
      {url ? (
        <img src={url} alt={file.name} className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full place-items-center text-stone-300">
          <Images className="h-6 w-6" />
        </div>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-stone-900/70 text-white opacity-0 transition group-hover/thumb:opacity-100"
        aria-label="Remove image"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <span className="absolute inset-x-0 bottom-0 truncate bg-stone-900/55 px-1.5 py-0.5 text-[10px] text-white">
        {file.name}
      </span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   STAGE 2 — Parsing (mock OCR -> editable Markdown)
-------------------------------------------------------------------------- */

function ParsingStage({ scenario, markdown, setMarkdown, files, sourceLabel, onBack, onContinue }) {
  const [scanning, setScanning] = useState(true);
  const [log, setLog] = useState([]);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    setScanning(true);
    setLog([]);
    const steps = [
      "Initializing OCR engine…",
      files.length ? `Scanning ${files.length} image${files.length > 1 ? "s" : ""}…` : "Reading pasted transcript…",
      "Detecting message bubbles & timestamps…",
      "Resolving usernames…",
      "Formatting clean Markdown…",
    ];
    const timers = [];
    steps.forEach((s, i) => {
      timers.push(setTimeout(() => setLog((prev) => [...prev, s]), 350 + i * 360));
    });
    timers.push(setTimeout(() => setScanning(false), 350 + steps.length * 360 + 300));
    return () => timers.forEach(clearTimeout);
  }, [files.length]);

  const participants = scenario.participants;
  const messageCount = scenario.messages.length;

  return (
    <div className="animate-fade-up">
      <SectionHeading
        icon={ScanText}
        eyebrow="Step 2 · Parse"
        title="We turned the chat into clean Markdown"
        subtitle="Here's the extracted transcript. Tweak anything that came out wrong — fix a name, drop a message — then continue."
      />

      {scanning ? (
        <OcrLoader files={files} log={log} sourceLabel={sourceLabel} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left: source + participants */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-stone-700">
                <BadgeCheck className="h-4 w-4 text-emerald-600" />
                Extraction complete
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <Row label="Source" value={sourceLabel} />
                <Row label="Channel" value={scenario.channel} />
                <Row label="Messages" value={`${messageCount} parsed`} />
                <Row label="Confidence" value="98.2% OCR" />
              </dl>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-stone-400">
                People in this chat
              </p>
              <ul className="space-y-3">
                {participants.map((p) => (
                  <li key={p.name} className="flex items-center gap-3">
                    <Avatar person={p} size={34} />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-stone-700">{p.name}</p>
                      <p className="truncate text-xs text-stone-400">{p.wants.join(" · ")}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: editable markdown */}
          <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-stone-100 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-stone-600">
                <FileText className="h-4 w-4 text-teal-700" />
                transcript.md
              </div>
              <button
                onClick={() => setPreview((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-stone-500 transition hover:bg-stone-100 hover:text-stone-700"
              >
                {preview ? <Pencil className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {preview ? "Edit" : "Preview"}
              </button>
            </div>
            {preview ? (
              <div className="max-h-[460px] overflow-auto p-5">
                <MarkdownPreview markdown={markdown} participants={participants} />
              </div>
            ) : (
              <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                spellCheck={false}
                className="h-[460px] w-full resize-none rounded-b-2xl bg-white p-5 font-mono text-[13px] leading-relaxed text-stone-700 outline-none placeholder:text-stone-300"
              />
            )}
          </div>
        </div>
      )}

      <StageNav
        onBack={onBack}
        backLabel="Back to upload"
        onContinue={onContinue}
        continueLabel="Extract destinations"
        continueIcon={MapPin}
        disabled={scanning}
      />
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-stone-400">{label}</dt>
      <dd className="truncate text-right font-medium text-stone-700">{value}</dd>
    </div>
  );
}

function OcrLoader({ files, log, sourceLabel }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-stone-400">
          {sourceLabel}
        </p>
        {files.length > 0 ? (
          <div className="grid grid-cols-3 gap-3">
            {files.slice(0, 6).map((file, i) => (
              <ScanThumb key={i} file={file} delay={i * 0.25} />
            ))}
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-xl bg-stone-50 p-4 ring-1 ring-stone-100">
            <div className="space-y-2">
              {[90, 75, 82, 60, 70].map((w, i) => (
                <div
                  key={i}
                  className="h-2.5 rounded-full bg-stone-200 shimmer"
                  style={{ width: `${w}%` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
            <Loader2 className="h-5 w-5 animate-spin" />
          </span>
          <div>
            <p className="text-sm font-semibold text-stone-700">Reading your chat…</p>
            <p className="text-xs text-stone-400">Running OCR + structure detection</p>
          </div>
        </div>
        <ul className="mt-5 space-y-2.5">
          {log.map((line, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm text-stone-600 animate-fade">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              {line}
            </li>
          ))}
          {log.length < 5 && (
            <li className="flex items-center gap-2.5 text-sm text-stone-400">
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
              working…
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

function ScanThumb({ file, delay }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);
  return (
    <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200">
      {url && <img src={url} alt="" className="h-full w-full object-cover opacity-90" />}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
        style={{
          backgroundImage: "linear-gradient(180deg, rgba(13,148,136,0.55), transparent)",
          animation: `scanmove 1.6s ${delay}s ease-in-out infinite`,
        }}
      />
      <style>{`@keyframes scanmove{0%{transform:translateY(-40%)}50%{transform:translateY(260%)}100%{transform:translateY(-40%)}}`}</style>
    </div>
  );
}

function MarkdownPreview({ markdown, participants }) {
  // Lightweight, purpose-built renderer for the transcript markdown.
  const colorFor = (name) => participants.find((p) => p.name === name)?.color || "#0f766e";
  const lines = markdown.split("\n");
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("# ")) {
      out.push(
        <h3 key={i} className="font-display text-lg font-semibold text-stone-800">
          {line.slice(2)}
        </h3>
      );
    } else if (line.startsWith("---")) {
      out.push(<hr key={i} className="my-3 border-stone-100" />);
    } else if (line.startsWith("**") && line.includes("·")) {
      // message header: **Name** · *time*
      const nameMatch = line.match(/\*\*(.+?)\*\*/);
      const timeMatch = line.match(/\*(.+?)\*\s*$/);
      const name = nameMatch ? nameMatch[1] : "";
      const time = timeMatch ? timeMatch[1].replace(/\*/g, "") : "";
      const body = lines[i + 1] || "";
      i += 1;
      out.push(
        <div key={i} className="mt-3 flex gap-2.5">
          <span
            className="mt-0.5 h-7 w-7 shrink-0 rounded-full text-center text-xs font-bold leading-7 text-white"
            style={{ backgroundColor: colorFor(name) }}
          >
            {name.slice(0, 1)}
          </span>
          <div className="min-w-0">
            <p className="text-xs">
              <span className="font-semibold text-stone-700">{name}</span>{" "}
              <span className="text-stone-400">· {time}</span>
            </p>
            <p className="text-sm text-stone-600">{body}</p>
          </div>
        </div>
      );
    } else if (line.startsWith("**")) {
      out.push(
        <p key={i} className="text-sm text-stone-500">
          {line.replace(/\*\*/g, "").replace(/`/g, "")}
        </p>
      );
    }
  }
  return <div className="space-y-1">{out}</div>;
}

/* --------------------------------------------------------------------------
   STAGE 3 — Destination extraction + simulated live web search
-------------------------------------------------------------------------- */

function ResearchStage({ scenario, markdown, onBack, onContinue }) {
  const [phase, setPhase] = useState("searching"); // searching | done
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(0);

  const detected = useMemo(() => detectPlaces(markdown), [markdown]);
  const research = scenario.research;
  const winner = scenario.candidates.reduce((a, b) => (b.votes > a.votes ? b : a));

  // Typewriter for the search query.
  useEffect(() => {
    setTyped("");
    setPhase("searching");
    setRevealed(0);
    const q = research.query;
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setTyped(q.slice(0, i));
      if (i >= q.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [research.query]);

  // Reveal sources one by one, then flip to results.
  useEffect(() => {
    const timers = [];
    research.sources.forEach((_, i) => {
      timers.push(setTimeout(() => setRevealed(i + 1), 900 + i * 520));
    });
    timers.push(
      setTimeout(() => setPhase("done"), 900 + research.sources.length * 520 + 500)
    );
    return () => timers.forEach(clearTimeout);
  }, [research.sources]);

  return (
    <div className="animate-fade-up">
      <SectionHeading
        icon={MapPin}
        eyebrow="Step 3 · Research"
        title={`The crew picked ${winner.emoji} ${scenario.city}`}
        subtitle="We tallied the votes from your chat, then ran a live search to pull the details that actually matter for this group."
      />

      {/* Destination candidates */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {scenario.candidates.map((c) => {
          const isWinner = c.name === winner.name;
          return (
            <div
              key={c.name}
              className={cx(
                "relative rounded-2xl border bg-white p-4 shadow-sm transition",
                isWinner ? "border-teal-300 ring-2 ring-teal-500/20" : "border-stone-200"
              )}
            >
              {isWinner && (
                <span className="absolute -top-2.5 left-4 inline-flex items-center gap-1 rounded-full bg-teal-700 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                  <Trophy className="h-3 w-3" /> Winner
                </span>
              )}
              <div className="flex items-center justify-between">
                <span className="text-2xl">{c.emoji}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
                  <Users className="h-3.5 w-3.5" /> {c.votes} vote{c.votes !== 1 ? "s" : ""}
                </span>
              </div>
              <p className="mt-2 text-sm font-bold text-stone-800">{c.name}</p>
              <p className="text-xs text-stone-500">{c.blurb}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(c.votes / scenario.participants.length) * 100}%`,
                    backgroundColor: isWinner ? "#0f766e" : "#d6d3d1",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {detected.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="font-semibold text-stone-400">Detected in transcript:</span>
          {detected.map((p) => (
            <span
              key={p.name}
              className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-medium text-stone-600 ring-1 ring-stone-200"
            >
              {p.emoji} {p.name}
            </span>
          ))}
        </div>
      )}

      {/* Simulated search bar */}
      <div className="mb-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-xl bg-stone-50 px-4 py-3 ring-1 ring-stone-200">
          <Globe className="h-4 w-4 shrink-0 text-teal-700" />
          <span className="min-w-0 flex-1 truncate font-mono text-sm text-stone-600">
            {typed}
            {phase === "searching" && <span className="ml-0.5 animate-pulse">▍</span>}
          </span>
          {phase === "searching" ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-stone-400" />
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <Check className="h-3.5 w-3.5" /> done
            </span>
          )}
        </div>

        <ul className="mt-3 space-y-2">
          {research.sources.map((s, i) => {
            const isRevealed = i < revealed;
            return (
              <li
                key={s.name}
                className={cx(
                  "flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-all duration-300",
                  isRevealed ? "opacity-100" : "opacity-40"
                )}
              >
                {isRevealed ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-stone-300" />
                )}
                <span className="min-w-0">
                  <span className="font-semibold text-stone-700">{s.name}</span>
                  {isRevealed && <span className="text-stone-500"> — {s.snippet}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Results */}
      {phase === "done" ? (
        <div className="animate-fade-up space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <Quote className="h-5 w-5 shrink-0 text-teal-600" />
              <p className="text-sm leading-relaxed text-stone-600">{research.summary}</p>
            </div>
          </div>

          {/* Attractions */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-stone-700">
              <Star className="h-4 w-4 text-amber-500" /> Top attractions
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {research.attractions.map((a, i) => (
                <div
                  key={a.name}
                  className="animate-fade-up rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
                      {a.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {a.rating}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-stone-800">{a.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{a.blurb}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Best time + costs */}
          <div className="grid gap-4 lg:grid-cols-2">
            <InfoCard
              icon={CloudSun}
              title="Best time to visit"
              accent="#0891b2"
              tag={research.bestTime.window}
            >
              <p className="text-sm leading-relaxed text-stone-600">{research.bestTime.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Chip icon={Thermometer}>{research.bestTime.temp}</Chip>
                <Chip icon={Users}>{research.bestTime.crowd}</Chip>
              </div>
            </InfoCard>

            <InfoCard
              icon={Wallet}
              title="Average costs"
              accent="#15803d"
              tag={research.costs.perDay}
            >
              <ul className="space-y-2">
                {research.costs.items.map((c) => (
                  <li key={c.label} className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 text-stone-600">
                      <c.icon className="h-4 w-4 text-stone-400" />
                      {c.label}
                    </span>
                    <span className="font-semibold text-stone-700">{c.amount}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>

          {/* Hidden gems */}
          <InfoCard icon={Gem} title="Hidden gems" accent="#7c3aed" tag="locals only">
            <div className="grid gap-3 sm:grid-cols-3">
              {research.hiddenGems.map((g) => (
                <div key={g.name} className="rounded-xl bg-stone-50 p-3 ring-1 ring-stone-100">
                  <p className="text-sm font-semibold text-stone-700">{g.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{g.blurb}</p>
                </div>
              ))}
            </div>
          </InfoCard>
        </div>
      ) : (
        <ResultsSkeleton />
      )}

      <StageNav
        onBack={onBack}
        backLabel="Back to transcript"
        onContinue={onContinue}
        continueLabel="Compare with wishlist"
        continueIcon={BadgeCheck}
        disabled={phase !== "done"}
      />
    </div>
  );
}

function Chip({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-600 ring-1 ring-stone-200">
      {Icon && <Icon className="h-3.5 w-3.5 text-stone-400" />}
      {children}
    </span>
  );
}

function InfoCard({ icon: Icon, title, tag, accent, children }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="grid h-8 w-8 place-items-center rounded-lg text-white"
            style={{ backgroundColor: accent }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <h3 className="text-sm font-semibold text-stone-700">{title}</h3>
        </div>
        {tag && (
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-600">
            {tag}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-20 rounded-2xl bg-white shadow-sm shimmer ring-1 ring-stone-200" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-white shadow-sm shimmer ring-1 ring-stone-200" />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   STAGE 4 — Comparison / alignment matrix
-------------------------------------------------------------------------- */

function ComparisonStage({ scenario, onBack, onContinue, building }) {
  const counts = useMemo(() => {
    const c = { great: 0, good: 0, partial: 0 };
    scenario.alignment.forEach((a) => (c[a.verdict] += 1));
    return c;
  }, [scenario]);

  return (
    <div className="animate-fade-up">
      <SectionHeading
        icon={BadgeCheck}
        eyebrow="Step 4 · Compare"
        title="Does the destination match what everyone wanted?"
        subtitle="Every wish from the chat, lined up against what the destination actually offers — so nobody feels railroaded."
      />

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Matrix */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="grid grid-cols-[1.1fr_1.4fr_auto] gap-3 border-b border-stone-100 bg-stone-50/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-stone-400">
            <span>Who &amp; what they wanted</span>
            <span>What {scenario.city} offers</span>
            <span className="text-right">Match</span>
          </div>
          <ul className="divide-y divide-stone-100">
            {scenario.alignment.map((a, i) => {
              const person = scenario.participants.find((p) => p.name === a.person);
              return (
                <li
                  key={i}
                  className="grid grid-cols-[1.1fr_1.4fr_auto] items-center gap-3 px-5 py-3.5 animate-fade-up"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex items-center gap-2.5">
                    {person && <Avatar person={person} size={30} />}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-stone-700">{a.person}</p>
                      <p className="truncate text-xs text-stone-500">{a.want}</p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-stone-600">{a.offer}</p>
                  <div className="flex justify-end">
                    <VerdictBadge verdict={a.verdict} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Score panel */}
        <div className="space-y-4">
          <ScoreGauge score={scenario.alignmentScore} />

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-stone-400">
              Match breakdown
            </p>
            <div className="space-y-3">
              <BreakdownRow verdict="great" count={counts.great} total={scenario.alignment.length} />
              <BreakdownRow verdict="good" count={counts.good} total={scenario.alignment.length} />
              <BreakdownRow verdict="partial" count={counts.partial} total={scenario.alignment.length} />
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-teal-50 p-3 text-xs leading-relaxed text-teal-800 ring-1 ring-teal-600/15">
              <Heart className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Strong consensus. The few partial matches have easy workarounds baked into the itinerary.
              </span>
            </div>
          </div>
        </div>
      </div>

      <StageNav
        onBack={onBack}
        backLabel="Back to research"
        onContinue={onContinue}
        continueLabel="Build the itinerary"
        continueIcon={CalendarDays}
        loading={building}
      />
    </div>
  );
}

function ScoreGauge({ score }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const dur = 900;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(eased * score));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (shown / 100) * circ;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-400">
        Group alignment
      </p>
      <div className="relative mx-auto my-2 h-36 w-36">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={r} fill="none" stroke="#f1f0ef" strokeWidth="12" />
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="#0f766e"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 grid place-content-center">
          <span className="font-display text-4xl font-semibold text-stone-800">{shown}%</span>
        </div>
      </div>
      <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
        <TrendingUp className="h-4 w-4" /> Excellent fit for the crew
      </p>
    </div>
  );
}

function BreakdownRow({ verdict, count, total }) {
  const v = VERDICTS[verdict];
  const Icon = v.icon;
  const pct = total ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className={cx("inline-flex items-center gap-1.5 font-semibold", v.text)}>
          <Icon className="h-3.5 w-3.5" />
          {v.label}
        </span>
        <span className="font-semibold text-stone-500">
          {count}/{total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: v.bar }}
        />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   STAGE 5 — Final itinerary
-------------------------------------------------------------------------- */

function ItineraryStage({ scenario, onBack, onRestart }) {
  const [copied, setCopied] = useState(false);
  const md = useMemo(() => buildItineraryMarkdown(scenario), [scenario]);
  const activityTotal = useMemo(() => totalActivities(scenario), [scenario]);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
    } catch {
      // Fallback for environments without the async clipboard API.
      const ta = document.createElement("textarea");
      ta.value = md;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        /* ignore */
      }
      document.body.removeChild(ta);
    }
  };

  const download = () => {
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Ramblin-${scenario.city.replace(/\s+/g, "-").toLowerCase()}-itinerary.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <div
        className="relative overflow-hidden rounded-3xl p-7 text-white shadow-lg sm:p-9"
        style={{ backgroundImage: "linear-gradient(135deg,#115e59 0%,#0f766e 45%,#0d9488 100%)" }}
      >
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle,#ffffff,transparent 70%)" }}
        />
        <div className="relative">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            <PartyPopper className="h-3.5 w-3.5" /> Your itinerary is ready
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {scenario.emoji} {scenario.tripTitle}
          </h2>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {scenario.city}, {scenario.region}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" /> {scenario.dates}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4" /> {scenario.partySize}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4" /> {scenario.alignmentScore}% match
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50 active:scale-[0.98]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy to clipboard"}
            </button>
            <button
              onClick={download}
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/25 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" /> Download Markdown
            </button>
          </div>
        </div>
      </div>

      {/* Stat strip */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={CalendarDays} label="Days" value={scenario.itinerary.length} />
        <StatCard
          icon={MapPin}
          label="Activities"
          value={scenario.itinerary.reduce((n, d) => n + d.items.length, 0)}
        />
        <StatCard icon={DollarSign} label="Activities est." value={`~$${activityTotal} pp`} />
        <StatCard icon={Wallet} label="Daily budget" value={scenario.research.costs.perDay} />
      </div>

      {/* Day-by-day */}
      <div className="mt-7 space-y-5">
        {scenario.itinerary.map((day, idx) => (
          <DayCard key={day.day} day={day} index={idx} />
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-stone-700">Built from your group chat</p>
            <p className="text-xs text-stone-500">
              Edit the Markdown anytime — it's portable to Notion, Docs or anywhere.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <GhostButton onClick={onBack} icon={ArrowLeft}>
            Back
          </GhostButton>
          <GhostButton onClick={onRestart} icon={RotateCcw}>
            Plan another trip
          </GhostButton>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <Icon className="h-4 w-4 text-teal-700" />
      <p className="mt-2 font-display text-xl font-semibold text-stone-800">{value}</p>
      <p className="text-xs text-stone-400">{label}</p>
    </div>
  );
}

function DayCard({ day, index }) {
  return (
    <div
      className="animate-fade-up overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center gap-3 border-b border-stone-100 bg-stone-50/60 px-5 py-3.5">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-white"
          style={{ backgroundImage: "linear-gradient(135deg,#0d9488,#0f766e)" }}
        >
          {day.day}
        </span>
        <div>
          <p className="font-display text-lg font-semibold leading-tight text-stone-800">
            Day {day.day} — {day.title}
          </p>
          <p className="text-xs text-stone-500">{day.vibe}</p>
        </div>
      </div>

      <ol className="relative px-5 py-4">
        <span className="absolute bottom-6 left-[2.35rem] top-6 w-px bg-stone-200" />
        {day.items.map((item, i) => {
          const Icon = TYPE_ICONS[item.type] || MapPin;
          const tint = TYPE_TINT[item.type] || "#0f766e";
          return (
            <li key={i} className="relative flex gap-4 py-2.5">
              <div className="z-10 flex flex-col items-center">
                <span
                  className="grid h-9 w-9 place-items-center rounded-full bg-white ring-4 ring-white"
                  style={{ color: tint, boxShadow: "inset 0 0 0 2px currentColor" }}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-800">
                    <span className="mr-2 font-mono text-xs font-bold text-stone-400">
                      {item.time}
                    </span>
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed text-stone-500">{item.detail}</p>
                </div>
                <span
                  className={cx(
                    "shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold",
                    item.cost > 0 ? "bg-stone-100 text-stone-600" : "bg-emerald-50 text-emerald-600"
                  )}
                >
                  {item.cost > 0 ? `$${item.cost}` : "Free"}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Shared stage navigation
-------------------------------------------------------------------------- */

function StageNav({ onBack, backLabel, onContinue, continueLabel, continueIcon, disabled, loading }) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      <GhostButton onClick={onBack} icon={ArrowLeft}>
        {backLabel}
      </GhostButton>
      <PrimaryButton onClick={onContinue} disabled={disabled} loading={loading} icon={continueIcon}>
        {continueLabel}
        {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
      </PrimaryButton>
    </div>
  );
}

/* --------------------------------------------------------------------------
   ROOT — orchestrates the staged flow
-------------------------------------------------------------------------- */

export default function Ramblin() {
  const [stage, setStage] = useState("upload");
  const [scenario, setScenario] = useState(null);
  const [markdown, setMarkdown] = useState("");
  const [files, setFiles] = useState([]);
  const [sourceLabel, setSourceLabel] = useState("");
  const [building, setBuilding] = useState(false);

  const handleIngest = useCallback(({ mode, files: incoming, seed, sourceLabel: label }) => {
    const chosen = pickScenario(mode === "sample" ? "" : seed);
    setScenario(chosen);
    setFiles(incoming || []);
    setSourceLabel(label);
    setMarkdown(buildTranscriptMarkdown(chosen, label));
    setStage("parsing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goto = useCallback((next) => {
    setStage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const buildItinerary = useCallback(() => {
    setBuilding(true);
    setTimeout(() => {
      setBuilding(false);
      goto("itinerary");
    }, 1100);
  }, [goto]);

  const restart = useCallback(() => {
    setScenario(null);
    setFiles([]);
    setMarkdown("");
    setSourceLabel("");
    setStage("upload");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <div className="hidden md:block">
            <Stepper current={stage} />
          </div>
          {stage !== "upload" ? (
            <button
              onClick={restart}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-stone-500 transition hover:bg-stone-200/60 hover:text-stone-700"
            >
              <RotateCcw className="h-4 w-4" /> <span className="hidden sm:inline">New trip</span>
            </button>
          ) : (
            <span className="hidden text-sm font-medium text-stone-400 sm:inline">
              Plan a trip from a chat
            </span>
          )}
        </div>
        {/* Mobile stepper */}
        <div className="border-t border-stone-200/70 px-4 py-2 md:hidden">
          <Stepper current={stage} />
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {stage === "upload" && <UploadStage onIngest={handleIngest} />}

        {stage === "parsing" && scenario && (
          <ParsingStage
            scenario={scenario}
            markdown={markdown}
            setMarkdown={setMarkdown}
            files={files}
            sourceLabel={sourceLabel}
            onBack={restart}
            onContinue={() => goto("research")}
          />
        )}

        {stage === "research" && scenario && (
          <ResearchStage
            scenario={scenario}
            markdown={markdown}
            onBack={() => goto("parsing")}
            onContinue={() => goto("comparison")}
          />
        )}

        {stage === "comparison" && scenario && (
          <ComparisonStage
            scenario={scenario}
            onBack={() => goto("research")}
            onContinue={buildItinerary}
            building={building}
          />
        )}

        {stage === "itinerary" && scenario && (
          <ItineraryStage scenario={scenario} onBack={() => goto("comparison")} onRestart={restart} />
        )}
      </main>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-center sm:px-6">
        <p className="text-xs text-stone-400">
          Ramblin · a demo that turns group chats into great trips. OCR &amp; web research are simulated, the wanderlust is real.
        </p>
      </footer>
    </div>
  );
}
