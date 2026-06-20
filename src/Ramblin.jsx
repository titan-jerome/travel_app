import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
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
  Landmark,
  Camera,
  Coffee,
  Music,
  ThumbsUp,
  Quote,
  Globe,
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
  Mountain,
  Waves,
  PawPrint,
  Bath,
  Plane,
  Navigation,
} from "lucide-react";

/* ============================================================================
   RAMBLIN — group chats into great trips.

   A single-file React experience that walks a user through five stages:
     upload → parsing (mock OCR) → research (mock web search) →
     comparison matrix → final itinerary.

   Everything (data, helpers, sub-components, styles) lives in this file and
   imports only from `react` and `lucide-react`.
============================================================================ */

/* ----------------------------------------------------------------------------
   MOCK DATA — three complete, self-contained trip "scenarios".
   Each one carries a consistent narrative from the chat all the way through to
   the final itinerary, so whichever one is picked feels real end-to-end.
---------------------------------------------------------------------------- */
const SCENARIOS = [
  {
    id: "kyoto",
    city: "Kyoto",
    region: "Japan",
    emoji: "⛩️",
    tripTitle: "The Kyoto Slow-Travel Pilgrimage",
    dates: "Aug 9 – Aug 13",
    partySize: "4 travelers",
    travelStyle: "Culture + nature, easy pace",
    accent: "#0f766e",
    heroGradient: "linear-gradient(135deg, #0f766e 0%, #115e59 55%, #134e4a 100%)",
    channel: "✈️ summer-squad",
    candidates: [
      { name: "Tokyo", emoji: "🗼", votes: 1 },
      { name: "Kyoto", emoji: "⛩️", votes: 4, winner: true },
      { name: "Costa Rica", emoji: "🌴", votes: 1 },
    ],
    participants: [
      { name: "Maya", initials: "MA", color: "#0f766e", wants: ["Temples & photo spots"] },
      { name: "Jordan", initials: "JO", color: "#b45309", wants: ["Cheap street food", "Not too touristy"] },
      { name: "Priya", initials: "PR", color: "#7c3aed", wants: ["Nature & hikes", "Slow mornings"] },
      { name: "Liam", initials: "LI", color: "#0369a1", wants: ["Good coffee", "One good night out"] },
    ],
    messages: [
      { user: "Maya", time: "9:14 AM", text: "ok i'm manifesting a real trip this year. who's in for August? 🙏" },
      { user: "Jordan", time: "9:15 AM", text: "in!! but my wallet is crying so pls nothing bougie 😭 cheap street food >>>" },
      { user: "Priya", time: "9:16 AM", text: "yes finally. i just want some nature + a couple of slow mornings, no 6am wakeups 😅" },
      { user: "Liam", time: "9:18 AM", text: "down. only ask: decent coffee and at least ONE good night out lol" },
      { user: "Maya", time: "9:19 AM", text: "i've been DYING to do temples + those crazy photo alleys. Japan??" },
      { user: "Jordan", time: "9:21 AM", text: "Tokyo? or is that too $$$" },
      { user: "Priya", time: "9:22 AM", text: "what about Kyoto — more chill + bamboo forest + day hikes nearby" },
      { user: "Liam", time: "9:24 AM", text: "Costa Rica was the other one on my list tbh" },
      { user: "Maya", time: "9:26 AM", text: "ok 3-way race: Tokyo 🗼 vs Kyoto ⛩️ vs Costa Rica 🌴" },
      { user: "Jordan", time: "9:27 AM", text: "Kyoto food markets are supposedly cheap AND insane. nishiki??" },
      { user: "Priya", time: "9:29 AM", text: "Kyoto gets my vote 🙋‍♀️ temples for Maya, hikes for me" },
      { user: "Liam", time: "9:31 AM", text: "fine fine Kyoto, but i'm holding u all to one karaoke night" },
      { user: "Maya", time: "9:32 AM", text: "KYOTO IT IS ⛩️🎉 someone make a doc before we forget" },
    ],
    research: {
      query: "Kyoto Japan travel guide — top attractions, best time to visit, costs, hidden gems",
      summary:
        "Kyoto, Japan's former imperial capital, packs 1,600+ Buddhist temples, geisha districts, and bamboo groves into a compact, walkable city. It pairs deep tradition with a surprisingly affordable food scene and works beautifully as a slow-travel base, with easy day trips to Nara, Osaka, and the Arashiyama mountains.",
      attractions: [
        { name: "Fushimi Inari Taisha", tag: "Iconic", rating: 4.8, blurb: "Thousands of vermillion torii gates winding up Mt. Inari — go at sunrise to beat the crowds." },
        { name: "Arashiyama Bamboo Grove", tag: "Nature", rating: 4.6, blurb: "Towering bamboo paths plus a riverside monkey park and old teahouses." },
        { name: "Kinkaku-ji (Golden Pavilion)", tag: "Must-see", rating: 4.7, blurb: "A gold-leaf Zen temple mirrored in a still reflecting pond — peak postcard Kyoto." },
        { name: "Nishiki Market", tag: "Food", rating: 4.5, blurb: "'Kyoto's Kitchen': 400m of stalls — soy-milk donuts, tako tamago, fresh yuba." },
        { name: "Gion District", tag: "Culture", rating: 4.6, blurb: "Lantern-lit lanes where you might glimpse a geiko hurrying to an evening appointment." },
        { name: "Philosopher's Path", tag: "Slow", rating: 4.4, blurb: "A dreamy canal-side stroll linking temples beneath cherry and maple trees." },
      ],
      bestTime: {
        window: "Late Mar–Apr & Oct–Nov",
        blurb:
          "Cherry blossoms in early April and fiery maples in November are unreal — and busiest. For your August trip, expect heat + humidity, so plan temples for mornings and cafés/museums midday.",
        temp: "Aug: 24–34°C / 75–93°F",
        crowd: "August is green, lush, and full of summer festivals (Gozan no Okuribi).",
      },
      costs: {
        level: "Mid / flexible",
        perDay: "$95–150 pp",
        items: [
          { label: "Hostel / ryokan bunk", amount: "$35–55 / night", icon: BedDouble },
          { label: "Ramen or market lunch", amount: "$7–12", icon: Utensils },
          { label: "Temple entry", amount: "$3–6", icon: Landmark },
          { label: "ICOCA transit day", amount: "$6–10", icon: Train },
          { label: "Kaiseki splurge dinner", amount: "$45+", icon: Sparkles },
        ],
      },
      hiddenGems: [
        { name: "Kurama-to-Kibune hike", blurb: "A forested mountain-temple trail ending at riverside dining platforms over a cold stream." },
        { name: "Kichi Kichi Omurice", blurb: "Theatrical chef, silky tornado omelette — book ahead, it's tiny and beloved." },
        { name: "Fushimi sake district", blurb: "Sake breweries + canal boats in southern Kyoto, almost no tourists midweek." },
      ],
      sources: [
        { name: "japan-guide.com", snippet: "Kyoto covers well in 3–4 days; base near Kyoto Station or Gion." },
        { name: "r/JapanTravel", snippet: "Nishiki Market + Pontocho alley for cheap eats; temples are cash-light." },
        { name: "TimeOut Kyoto", snippet: "Summer evenings = river dining in Kibune; best maples late Nov." },
        { name: "Numbeo · cost of living", snippet: "Inexpensive meal ≈ ¥1,000; transit pass ≈ ¥1,100/day." },
      ],
    },
    alignmentScore: 91,
    alignment: [
      { person: "Maya", want: "Temples & photo spots", offer: "1,600+ temples; Fushimi Inari & Gion are world-class", verdict: "great" },
      { person: "Jordan", want: "Cheap street food", offer: "Nishiki Market & Pontocho; meals from ~$7", verdict: "great" },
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
          { time: "14:00", title: "Check in near Gion, drop bags", detail: "Settle into the ryokan, grab matcha", type: "transit", cost: 0 },
          { time: "15:30", title: "Kiyomizu-dera + Sannenzaka lanes", detail: "Hillside temple & old wooden streets", type: "sight", cost: 4 },
          { time: "17:30", title: "Stroll Gion at dusk", detail: "Lantern hour, peak geiko-spotting", type: "culture", cost: 0 },
          { time: "19:30", title: "Pontocho alley dinner", detail: "Riverside lane, yakitori & beer", type: "food", cost: 18 },
        ],
      },
      {
        day: 2,
        title: "Torii Gates & Markets",
        vibe: "Early start, big payoff",
        items: [
          { time: "06:30", title: "Fushimi Inari at sunrise", detail: "Beat the crowds up the torii path", type: "sight", cost: 0 },
          { time: "09:30", title: "Coffee at % Arabica", detail: "Liam-approved pour-over", type: "food", cost: 5 },
          { time: "11:00", title: "Nishiki Market graze", detail: "Cheap-eats heaven for Jordan", type: "food", cost: 12 },
          { time: "14:00", title: "Nijo Castle", detail: "Nightingale floors & gardens", type: "culture", cost: 6 },
          { time: "20:00", title: "Karaoke, Kawaramachi", detail: "Liam's promised night out", type: "activity", cost: 20 },
        ],
      },
      {
        day: 3,
        title: "Arashiyama & Nature",
        vibe: "Bamboo, monkeys, river",
        items: [
          { time: "08:30", title: "Bamboo Grove walk", detail: "Go early for the quiet light", type: "nature", cost: 0 },
          { time: "10:00", title: "Iwatayama Monkey Park", detail: "Hilltop views over the city", type: "nature", cost: 4 },
          { time: "12:30", title: "Riverside yudofu lunch", detail: "Kyoto tofu by the Hozu", type: "food", cost: 15 },
          { time: "15:00", title: "Tenryu-ji + Philosopher's Path", detail: "Priya's slow nature afternoon", type: "nature", cost: 5 },
          { time: "18:30", title: "Ryokan dinner + onsen soak", detail: "Long, easy evening", type: "rest", cost: 40 },
        ],
      },
      {
        day: 4,
        title: "Nara Day Trip & Farewell",
        vibe: "Deer, mochi, last bites",
        items: [
          { time: "09:00", title: "Train to Nara, Todai-ji", detail: "Giant Buddha + bowing deer", type: "sight", cost: 9 },
          { time: "13:00", title: "Mochi & matcha in Naramachi", detail: "Fresh-pounded mochi show", type: "food", cost: 8 },
          { time: "16:00", title: "Kichi Kichi omurice (booked)", detail: "The tornado-omelette finale", type: "food", cost: 14 },
          { time: "19:00", title: "Fushimi sake send-off", detail: "Tasting in the brewery district", type: "activity", cost: 16 },
        ],
      },
    ],
  },

  {
    id: "lisbon",
    city: "Lisbon",
    region: "Portugal",
    emoji: "🌅",
    tripTitle: "Lisbon: Hills, Tiles & Sunsets",
    dates: "Oct 4 – Oct 8",
    partySize: "4 travelers",
    travelStyle: "Walkable city + beach day trips",
    accent: "#0e7490",
    heroGradient: "linear-gradient(135deg, #0e7490 0%, #0f766e 50%, #b45309 130%)",
    channel: "🌍 europe-or-bust",
    candidates: [
      { name: "Barcelona", emoji: "🏛️", votes: 1 },
      { name: "Santorini", emoji: "🇬🇷", votes: 1 },
      { name: "Lisbon", emoji: "🌅", votes: 4, winner: true },
    ],
    participants: [
      { name: "Sarah", initials: "SA", color: "#db2777", wants: ["Beach days", "Sunset views"] },
      { name: "John", initials: "JO", color: "#b45309", wants: ["Cheap food & wine", "Live music"] },
      { name: "Mei", initials: "ME", color: "#0f766e", wants: ["Walkable old town", "Art & tiles"] },
      { name: "Dre", initials: "DR", color: "#4338ca", wants: ["Day trips", "Cafés to work from"] },
    ],
    messages: [
      { user: "Sarah", time: "8:02 PM", text: "europe trip this fall? i NEED beach + a good sunset 🌅" },
      { user: "John", time: "8:03 PM", text: "as long as food + wine is cheap i'm so there 🍷 broke after the move lol" },
      { user: "Mei", time: "8:05 PM", text: "i want a cute walkable old town, tiles, little museums 🎨" },
      { user: "Dre", time: "8:06 PM", text: "can it have good cafés? i might work a couple mornings + want easy day trips" },
      { user: "Sarah", time: "8:08 PM", text: "options: Barcelona? Santorini? Lisbon?" },
      { user: "John", time: "8:09 PM", text: "Santorini is stunning but $$$ and tiny" },
      { user: "Mei", time: "8:10 PM", text: "Lisbon!! trams, azulejo tiles, miradouros for ur sunsets sarah 😌" },
      { user: "Dre", time: "8:12 PM", text: "lisbon has the Sintra day trip + insane pastéis... sold" },
      { user: "Sarah", time: "8:13 PM", text: "is there actual beach tho" },
      { user: "Mei", time: "8:14 PM", text: "Cascais + Costa da Caparica are like 30–40 min out 🏖️" },
      { user: "John", time: "8:15 PM", text: "wine + grilled sardines for like nothing... LISBON" },
      { user: "Sarah", time: "8:16 PM", text: "ok Lisbon wins, but we're chasing one perfect sunset minimum 🌇" },
      { user: "Dre", time: "8:17 PM", text: "logging it. someone reserve a pastel de nata quota for me" },
    ],
    research: {
      query: "Lisbon Portugal travel guide — top attractions, best time to visit, costs, hidden gems",
      summary:
        "Lisbon drapes across seven hills above the Tagus, mixing pastel facades, azulejo tiles, and rattling yellow trams with a buzzing, budget-friendly food scene. Hilltop miradouros deliver the sunsets, Sintra and Cascais make for easy day trips, and grilled sardines with vinho verde rarely cost more than a few euros.",
      attractions: [
        { name: "Belém (Jerónimos + Tower)", tag: "Must-see", rating: 4.7, blurb: "Manueline masterpieces and the original Pastéis de Belém, baking since 1837." },
        { name: "Alfama & Tram 28", tag: "Iconic", rating: 4.6, blurb: "Medieval lanes, fado drifting from doorways, and the classic yellow-tram climb." },
        { name: "Miradouro da Senhora do Monte", tag: "Sunset", rating: 4.8, blurb: "The highest viewpoint — castle, river, and rooftops glowing at golden hour." },
        { name: "Time Out Market", tag: "Food", rating: 4.5, blurb: "Dozens of top Lisbon chefs under one roof; come hungry and share everything." },
        { name: "LX Factory", tag: "Culture", rating: 4.4, blurb: "A converted industrial complex of bookshops, murals, brunch, and rooftop bars." },
        { name: "São Jorge Castle", tag: "Views", rating: 4.5, blurb: "Moorish ramparts with peacocks and the best panorama over the Baixa." },
      ],
      bestTime: {
        window: "May–Jun & Sep–Oct",
        blurb:
          "Shoulder season means warm sun, a swimmable sea, and far thinner crowds than August. Your October timing still hits the low-20s°C with cheaper flights and golden light for those miradouro sunsets.",
        temp: "Oct: 16–24°C / 61–75°F",
        crowd: "Sep–Oct is pleasant with noticeably fewer tour groups.",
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
        { name: "Pensão Amor", blurb: "A former brothel turned plush bar with velvet rooms and live jazz off Cais do Sodré." },
        { name: "Cervejaria Ramiro", blurb: "Legendary seafood — garlic prawns, percebes — finished with a steak sandwich." },
        { name: "Costa da Caparica sunset", blurb: "Locals' beach across the bridge: surf, seafood shacks, and a true ocean sunset for Sarah." },
      ],
      sources: [
        { name: "lonelyplanet.com", snippet: "Base in Baixa/Chiado; ride Tram 28 early to skip the crush." },
        { name: "r/travel", snippet: "Time Out Market is touristy but genuinely great; Ramiro for seafood." },
        { name: "Skyscanner", snippet: "Sep–Oct fares to LIS drop ~30% vs summer." },
        { name: "Numbeo · cost of living", snippet: "Inexpensive meal ≈ €9; transit pass ≈ €6.80/day." },
      ],
    },
    alignmentScore: 94,
    alignment: [
      { person: "Sarah", want: "Beach days", offer: "Cascais & Costa da Caparica, 30–40 min by train/ferry", verdict: "good" },
      { person: "Sarah", want: "Sunset views", offer: "Miradouros + Caparica deliver nightly golden hour", verdict: "great" },
      { person: "John", want: "Cheap food & wine", offer: "Sardines + vinho verde for ~€10; pastéis €1.50", verdict: "great" },
      { person: "John", want: "Live music", offer: "Fado houses in Alfama; jazz at Pensão Amor", verdict: "good" },
      { person: "Mei", want: "Walkable old town", offer: "Alfama & Baixa are dense, hilly, hugely walkable", verdict: "great" },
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
          { time: "13:00", title: "Check in, Chiado", detail: "Drop bags, first bica coffee", type: "transit", cost: 0 },
          { time: "14:30", title: "Ride Tram 28 through Alfama", detail: "The classic creaking climb", type: "sight", cost: 3 },
          { time: "16:30", title: "São Jorge Castle", detail: "Ramparts, peacocks, panorama", type: "views", cost: 11 },
          { time: "18:30", title: "Sunset at Senhora do Monte", detail: "Sarah's golden-hour opener", type: "sight", cost: 0 },
          { time: "20:00", title: "Fado dinner in Alfama", detail: "Soulful song + petiscos", type: "food", cost: 22 },
        ],
      },
      {
        day: 2,
        title: "Belém & the River",
        vibe: "Monuments + custard",
        items: [
          { time: "09:30", title: "Jerónimos Monastery", detail: "Manueline stone lacework", type: "culture", cost: 10 },
          { time: "11:00", title: "Pastéis de Belém (the original)", detail: "Dre's nata quota begins", type: "food", cost: 4 },
          { time: "12:30", title: "Belém Tower + MAAT riverside", detail: "Riverfront walk & modern art", type: "sight", cost: 8 },
          { time: "16:00", title: "LX Factory browse + coffee", detail: "Murals, bookshops, Mei's tiles", type: "activity", cost: 6 },
          { time: "20:00", title: "Time Out Market feast", detail: "Sample a dozen chefs at once", type: "food", cost: 20 },
        ],
      },
      {
        day: 3,
        title: "Sintra Day Trip",
        vibe: "Palaces in the clouds",
        items: [
          { time: "08:40", title: "Train to Sintra", detail: "Dre's easy day trip", type: "transit", cost: 5 },
          { time: "10:00", title: "Pena Palace + gardens", detail: "Candy-colored hilltop palace", type: "sight", cost: 16 },
          { time: "13:00", title: "Quinta da Regaleira wells", detail: "Spiral initiation well & tunnels", type: "sight", cost: 13 },
          { time: "15:30", title: "Lunch + travesseiros", detail: "Sintra's famous pastries", type: "food", cost: 12 },
          { time: "19:00", title: "Cais do Sodré bars", detail: "John's live-music night", type: "activity", cost: 15 },
        ],
      },
      {
        day: 4,
        title: "Beach & Farewell",
        vibe: "Sand, seafood, send-off",
        items: [
          { time: "10:00", title: "Train to Cascais", detail: "Sarah's beach morning", type: "transit", cost: 5 },
          { time: "11:00", title: "Beach + boardwalk", detail: "Swim, sun, gelato", type: "beach", cost: 0 },
          { time: "14:00", title: "Seafood lunch, Ramiro-style", detail: "Garlic prawns & percebes", type: "food", cost: 24 },
          { time: "18:30", title: "Costa da Caparica sunset", detail: "The promised perfect sunset", type: "sight", cost: 0 },
          { time: "20:30", title: "Last vinho verde, Pensão Amor", detail: "Velvet rooms, live jazz", type: "activity", cost: 14 },
        ],
      },
    ],
  },

  {
    id: "costarica",
    city: "Costa Rica",
    region: "Arenal → Manuel Antonio",
    emoji: "🌴",
    tripTitle: "Costa Rica: Pura Vida Adventure",
    dates: "Dec 6 – Dec 11",
    partySize: "4 travelers",
    travelStyle: "Adventure + wildlife + beach",
    accent: "#15803d",
    heroGradient: "linear-gradient(135deg, #15803d 0%, #0f766e 55%, #0e7490 110%)",
    channel: "🌴 adventure-fund",
    candidates: [
      { name: "Bali", emoji: "🛕", votes: 1 },
      { name: "Tulum", emoji: "🏖️", votes: 1 },
      { name: "Costa Rica", emoji: "🌴", votes: 4, winner: true },
    ],
    participants: [
      { name: "Ben", initials: "BE", color: "#15803d", wants: ["Adrenaline & adventure", "Wildlife"] },
      { name: "Chloe", initials: "CH", color: "#0d9488", wants: ["Beach + yoga", "Wellness"] },
      { name: "Marcus", initials: "MA", color: "#c2410c", wants: ["Value for money", "Local food"] },
      { name: "Nina", initials: "NI", color: "#7c3aed", wants: ["Off the beaten path", "Great photos"] },
    ],
    messages: [
      { user: "Ben", time: "7:41 AM", text: "winter escape?? i want ADVENTURE. ziplines, volcanoes, the works 🌋" },
      { user: "Chloe", time: "7:43 AM", text: "as long as there's beach + yoga somewhere i'm in 🧘‍♀️🏝️" },
      { user: "Marcus", time: "7:45 AM", text: "i'll go anywhere with good cheap food that's actually worth the $$" },
      { user: "Nina", time: "7:46 AM", text: "i want somewhere photogenic + a lil off the beaten path 📸" },
      { user: "Ben", time: "7:48 AM", text: "Costa Rica vs Bali vs Tulum?" },
      { user: "Marcus", time: "7:49 AM", text: "Tulum got expensive + crowded i hear" },
      { user: "Chloe", time: "7:51 AM", text: "Bali is kinda far for our 6 days tho 😩" },
      { user: "Nina", time: "7:52 AM", text: "Costa Rica = cloud forests, sloths, two coasts. pura vida 🦥" },
      { user: "Ben", time: "7:53 AM", text: "Arenal volcano + zipline + whitewater?? YES" },
      { user: "Chloe", time: "7:55 AM", text: "Nosara/Santa Teresa are literally yoga+surf towns 🌊" },
      { user: "Marcus", time: "7:56 AM", text: "casados + gallo pinto for a few bucks, and nature is mostly free... sold" },
      { user: "Nina", time: "7:57 AM", text: "Costa Rica it is 🇨🇷 sloth count goal: 5" },
      { user: "Ben", time: "7:58 AM", text: "logging it. pura vida babyyy" },
    ],
    research: {
      query: "Costa Rica travel guide — Arenal & Manuel Antonio: attractions, best time, costs, hidden gems",
      summary:
        "Costa Rica crams cloud forests, active volcanoes, and two coastlines into a country the size of West Virginia, with ~28% of its land protected. A classic loop pairs adventure around Arenal/La Fortuna with beach and wildlife at Manuel Antonio — all on a famously easygoing 'pura vida' budget.",
      attractions: [
        { name: "Arenal Volcano & La Fortuna", tag: "Adventure", rating: 4.8, blurb: "Hike old lava trails, then soak in natural hot springs under the cone." },
        { name: "Monteverde Cloud Forest", tag: "Nature", rating: 4.7, blurb: "Misty canopy walkways, hanging bridges, and the country's best ziplines." },
        { name: "Manuel Antonio NP", tag: "Wildlife", rating: 4.6, blurb: "Sloths, monkeys, and toucans on jungle trails that spill onto white-sand beaches." },
        { name: "La Fortuna Waterfall", tag: "Iconic", rating: 4.6, blurb: "A 70m cascade into an emerald pool; 500 steps down, very worth it." },
        { name: "Río Celeste", tag: "Hidden", rating: 4.7, blurb: "A surreal turquoise river inside Tenorio Volcano park — a true off-the-path win." },
        { name: "Santa Teresa / Nosara", tag: "Beach", rating: 4.5, blurb: "Surf breaks, sunset bonfires, and a deep yoga + wellness scene." },
      ],
      bestTime: {
        window: "Dec–Apr (dry season)",
        blurb:
          "Your winter timing is perfect: the December–April dry season means sunny days, easier wildlife spotting, and reliable beach weather. December is lush right after the green season — just book Arenal stays a little ahead.",
        temp: "Dec: 22–31°C / 72–88°F",
        crowd: "Dec–Apr is peak but gorgeous; reserve hot springs early.",
      },
      costs: {
        level: "Mid / great value",
        perDay: "$80–140 pp",
        items: [
          { label: "Cabina / hostel", amount: "$30–50 / night", icon: BedDouble },
          { label: "Casado lunch", amount: "$6–9", icon: Utensils },
          { label: "National park entry", amount: "$16", icon: Mountain },
          { label: "Zipline canopy tour", amount: "$50", icon: Waves },
          { label: "Shared shuttle hop", amount: "$25–55", icon: Bus },
        ],
      },
      hiddenGems: [
        { name: "Río Celeste hike", blurb: "The turquoise waterfall most tour buses skip — go early before the color flattens." },
        { name: "Bijagua sloth sanctuary", blurb: "Community-run, tiny groups, near-guaranteed wild sloth sightings off the gringo trail." },
        { name: "El Avión, Manuel Antonio", blurb: "Drinks inside a real 1954 cargo-plane wreck on a jungle ridge at sunset." },
      ],
      sources: [
        { name: "Lonely Planet · Costa Rica", snippet: "6 days: 3 nights La Fortuna area, 3 Manuel Antonio." },
        { name: "r/CostaRica", snippet: "Shared shuttles beat public buses for time; book Arenal springs ahead." },
        { name: "TripAdvisor", snippet: "Manuel Antonio: hire a guide with a scope — you'll see 10x the wildlife." },
        { name: "Numbeo · cost of living", snippet: "Casado ≈ $7; domestic shuttle ≈ $30–55 between hubs." },
      ],
    },
    alignmentScore: 93,
    alignment: [
      { person: "Ben", want: "Adrenaline & adventure", offer: "Ziplines, whitewater, volcano hikes around Arenal & Monteverde", verdict: "great" },
      { person: "Ben", want: "Wildlife", offer: "Sloths, monkeys, toucans in Manuel Antonio & Bijagua", verdict: "great" },
      { person: "Chloe", want: "Beach + yoga", offer: "Santa Teresa & Nosara are surf-yoga towns; MA beaches too", verdict: "great" },
      { person: "Chloe", want: "Wellness", offer: "Hot springs, jungle spas, daily drop-in yoga", verdict: "good" },
      { person: "Marcus", want: "Value for money", offer: "Casados ~$7, most nature is low-cost; strong $/experience", verdict: "good" },
      { person: "Marcus", want: "Local food", offer: "Gallo pinto, casados, ceviche, fresh fruit everywhere", verdict: "great" },
      { person: "Nina", want: "Off the beaten path", offer: "Río Celeste & Bijagua dodge the crowds", verdict: "good" },
      { person: "Nina", want: "Great photos", offer: "Volcano, turquoise rivers, sloths — endlessly photogenic", verdict: "great" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Land & La Fortuna",
        vibe: "Volcano on the horizon",
        items: [
          { time: "11:00", title: "Arrive SJO, shuttle to La Fortuna", detail: "Scenic 3hr ride north", type: "transit", cost: 50 },
          { time: "16:00", title: "Check in, town stroll", detail: "Settle, fresh-fruit batido", type: "rest", cost: 0 },
          { time: "17:30", title: "Arenal hot springs soak", detail: "Chloe's wellness opener", type: "activity", cost: 35 },
          { time: "19:30", title: "Casado dinner in town", detail: "Marcus's cheap-eats win", type: "food", cost: 8 },
        ],
      },
      {
        day: 2,
        title: "Arenal Adventure",
        vibe: "Adrenaline day",
        items: [
          { time: "07:30", title: "Arenal lava trail hike", detail: "Old flows + volcano views", type: "nature", cost: 16 },
          { time: "11:00", title: "La Fortuna Waterfall", detail: "500 steps to the emerald pool", type: "sight", cost: 18 },
          { time: "14:30", title: "Whitewater rafting, Río Balsa", detail: "Ben's adrenaline fix", type: "activity", cost: 65 },
          { time: "19:00", title: "Pizza + cervezas in town", detail: "Earned-it dinner", type: "food", cost: 12 },
        ],
      },
      {
        day: 3,
        title: "Río Celeste Detour",
        vibe: "Off the beaten path",
        items: [
          { time: "07:00", title: "Drive to Tenorio NP", detail: "Nina's hidden-gem day", type: "transit", cost: 20 },
          { time: "09:00", title: "Río Celeste turquoise hike", detail: "Surreal blue waterfall", type: "nature", cost: 12 },
          { time: "13:00", title: "Bijagua sloth sanctuary", detail: "Sloth-count progress 🦥", type: "wildlife", cost: 25 },
          { time: "17:00", title: "Transfer toward the coast", detail: "Shuttle to Manuel Antonio", type: "transit", cost: 55 },
        ],
      },
      {
        day: 4,
        title: "Manuel Antonio Wildlife",
        vibe: "Sloths & sand",
        items: [
          { time: "07:00", title: "Manuel Antonio NP w/ guide", detail: "Scope-spotting wildlife", type: "wildlife", cost: 40 },
          { time: "12:30", title: "Beach + picnic", detail: "White sand right off the trail", type: "beach", cost: 0 },
          { time: "15:00", title: "Catamaran snorkel sunset", detail: "Reef, rays, golden hour", type: "activity", cost: 75 },
          { time: "19:30", title: "Drinks at El Avión", detail: "Sunset in a 1954 plane wreck", type: "food", cost: 18 },
        ],
      },
      {
        day: 5,
        title: "Surf, Yoga & Farewell",
        vibe: "Pura vida wind-down",
        items: [
          { time: "07:00", title: "Sunrise yoga session", detail: "Chloe's morning flow", type: "activity", cost: 15 },
          { time: "09:00", title: "Beginner surf lesson", detail: "Pacific beach break", type: "activity", cost: 45 },
          { time: "13:00", title: "Ceviche + casado lunch", detail: "Last fresh local plate", type: "food", cost: 10 },
          { time: "16:00", title: "Café crawl, Quepos", detail: "Souvenirs + cortado", type: "activity", cost: 8 },
          { time: "18:00", title: "Shuttle to SJO, last sunset", detail: "Pura vida send-off", type: "transit", cost: 55 },
        ],
      },
    ],
  },
];

/* A small dictionary so the research stage can "detect" places mentioned in the
   (possibly edited) transcript — makes the extraction feel responsive. */
const KNOWN_PLACES = [
  { name: "Tokyo", emoji: "🗼" },
  { name: "Kyoto", emoji: "⛩️" },
  { name: "Osaka", emoji: "🏯" },
  { name: "Nara", emoji: "🦌" },
  { name: "Costa Rica", emoji: "🌴" },
  { name: "Lisbon", emoji: "🌅" },
  { name: "Barcelona", emoji: "🏛️" },
  { name: "Santorini", emoji: "🇬🇷" },
  { name: "Sintra", emoji: "🏰" },
  { name: "Cascais", emoji: "🏖️" },
  { name: "Bali", emoji: "🛕" },
  { name: "Tulum", emoji: "🏝️" },
  { name: "Monteverde", emoji: "☁️" },
  { name: "Arenal", emoji: "🌋" },
];

/* ----------------------------------------------------------------------------
   HELPERS
---------------------------------------------------------------------------- */

/** Join class names, dropping falsy values. */
const cx = (...parts) => parts.filter(Boolean).join(" ");

/** Tiny stable string hash → non-negative integer. */
function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** Pick a scenario deterministically from a seed (random when seed is empty). */
function pickScenario(seed) {
  if (!seed) return SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
  return SCENARIOS[hashString(seed) % SCENARIOS.length];
}

/** Build the editable Markdown transcript for a scenario. */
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
  return lines.join("\n").trim();
}

/** Scan free text for any known place names (case-insensitive, word-ish boundary). */
function extractPlaces(text) {
  if (!text) return [];
  const found = [];
  const lower = text.toLowerCase();
  for (const place of KNOWN_PLACES) {
    const needle = place.name.toLowerCase();
    let idx = lower.indexOf(needle);
    let count = 0;
    while (idx !== -1) {
      count++;
      idx = lower.indexOf(needle, idx + needle.length);
    }
    if (count > 0) found.push({ ...place, count });
  }
  return found.sort((a, b) => b.count - a.count);
}

/** Sum the per-person activity costs across an itinerary. */
function totalActivities(scenario) {
  return scenario.itinerary.reduce(
    (sum, day) => sum + day.items.reduce((s, it) => s + (it.cost || 0), 0),
    0
  );
}

/** Render the final itinerary as a clean Markdown document for copy/download. */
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
    L.push(`*${d.vibe}*`);
    L.push("");
    d.items.forEach((it) => {
      const cost = it.cost > 0 ? ` _(~$${it.cost} pp)_` : " _(free)_";
      L.push(`- **${it.time}** ${it.title} — ${it.detail}${cost}`);
    });
  });
  L.push("");
  L.push("## 💰 Budget snapshot");
  L.push(`- Daily estimate: **${scenario.research.costs.perDay}** (${scenario.research.costs.level})`);
  L.push(
    `- Planned activities: **~$${totalActivities(scenario)} pp** across ${scenario.itinerary.length} days`
  );
  L.push("");
  L.push("---");
  L.push("*Generated with Ramblin 🧭 — group chats into great trips.*");
  return L.join("\n");
}

/** Map an itinerary item type to a lucide icon. */
const TYPE_ICON = {
  food: Utensils,
  sight: Landmark,
  culture: Camera,
  nature: Mountain,
  wildlife: PawPrint,
  activity: Sparkles,
  rest: Bath,
  transit: Navigation,
  views: Eye,
  beach: Waves,
};
const iconForType = (type) => TYPE_ICON[type] || MapPin;

/* Verdict styling for the alignment matrix. */
const VERDICTS = {
  great: { label: "Great match", icon: CheckCircle2, score: 100, text: "#047857", bg: "#ecfdf5", ring: "#a7f3d0", bar: "#10b981" },
  good: { label: "Good fit", icon: ThumbsUp, score: 78, text: "#0f766e", bg: "#f0fdfa", ring: "#99f6e4", bar: "#14b8a6" },
  partial: { label: "Partial", icon: Info, score: 52, text: "#b45309", bg: "#fffbeb", ring: "#fde68a", bar: "#f59e0b" },
};

const STAGES = ["upload", "parsing", "research", "comparison", "itinerary"];
const STEP_META = [
  { key: "upload", label: "Upload", icon: Upload },
  { key: "parsing", label: "Parse", icon: ScanText },
  { key: "research", label: "Research", icon: Search },
  { key: "comparison", label: "Compare", icon: BadgeCheck },
  { key: "itinerary", label: "Itinerary", icon: CalendarDays },
];

/* ----------------------------------------------------------------------------
   SMALL UI PRIMITIVES
---------------------------------------------------------------------------- */

function Logo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className="grid place-items-center w-10 h-10 rounded-2xl shadow-sm ring-1 ring-black/5"
        style={{ background: "linear-gradient(135deg, #0f766e, #115e59)" }}
      >
        <Compass className="w-5 h-5 text-white" strokeWidth={2.2} />
      </div>
      <div className="leading-none">
        <div className="font-display text-2xl font-semibold tracking-tight text-stone-800">
          Ramblin
        </div>
        <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-teal-700/70">
          chats → great trips
        </div>
      </div>
    </div>
  );
}

function Stepper({ current }) {
  const currentIdx = STAGES.indexOf(current);
  return (
    <div className="flex items-center w-full max-w-2xl mx-auto">
      {STEP_META.map((step, i) => {
        const done = i < currentIdx;
        const active = i === currentIdx;
        const Icon = done ? Check : step.icon;
        return (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div
                className={cx(
                  "grid place-items-center w-9 h-9 rounded-full border transition-all duration-300",
                  done && "bg-teal-600 border-teal-600 text-white",
                  active && "bg-white border-teal-600 text-teal-700 ring-4 ring-teal-600/15",
                  !done && !active && "bg-white border-stone-200 text-stone-300"
                )}
              >
                <Icon className="w-4 h-4" strokeWidth={2.4} />
              </div>
              <span
                className={cx(
                  "text-[11px] font-semibold tracking-wide hidden sm:block",
                  active ? "text-teal-700" : done ? "text-stone-500" : "text-stone-300"
                )}
              >
                {step.label}
              </span>
            </div>
            {i < STEP_META.length - 1 && (
              <div className="flex-1 h-0.5 mx-1.5 sm:mx-2 rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-teal-500 transition-all duration-500"
                  style={{ width: done ? "100%" : "0%" }}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function Avatar({ name, initials, color, size = 36 }) {
  return (
    <div
      className="grid place-items-center rounded-full text-white font-semibold shrink-0 ring-2 ring-white shadow-sm"
      style={{ background: color, width: size, height: size, fontSize: size * 0.36 }}
      title={name}
    >
      {initials}
    </div>
  );
}

function SectionTitle({ icon: Icon, children, hint }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className="grid place-items-center w-8 h-8 rounded-lg bg-teal-50 text-teal-700 ring-1 ring-teal-600/10">
        <Icon className="w-4 h-4" strokeWidth={2.2} />
      </div>
      <h3 className="text-base font-semibold text-stone-800">{children}</h3>
      {hint && <span className="text-xs text-stone-400 ml-1">{hint}</span>}
    </div>
  );
}

function Card({ className, style, children }) {
  return (
    <div
      className={cx(
        "bg-white rounded-2xl ring-1 ring-stone-200/80 shadow-sm",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

function VerdictBadge({ verdict }) {
  const v = VERDICTS[verdict] || VERDICTS.good;
  const Icon = v.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ring-1"
      style={{ color: v.text, background: v.bg, borderColor: v.ring, boxShadow: `inset 0 0 0 1px ${v.ring}` }}
    >
      <Icon className="w-3.5 h-3.5" strokeWidth={2.4} />
      {v.label}
    </span>
  );
}

function PrimaryButton({ children, onClick, disabled, className }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cx(
        "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white",
        "shadow-sm transition-all duration-200 active:scale-[0.98]",
        disabled
          ? "bg-stone-300 cursor-not-allowed"
          : "bg-teal-700 hover:bg-teal-800 hover:shadow-md",
        className
      )}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold",
        "text-stone-600 bg-white ring-1 ring-stone-200 hover:bg-stone-50 hover:text-stone-800",
        "transition-all duration-200 active:scale-[0.98]",
        className
      )}
    >
      {children}
    </button>
  );
}

/* Skeleton line used by loading states. */
function SkeletonLine({ w = "100%", h = 12 }) {
  return (
    <div
      className="shimmer rounded-md bg-stone-200/80"
      style={{ width: w, height: h }}
    />
  );
}

/* ----------------------------------------------------------------------------
   STAGE 1 — UPLOAD
---------------------------------------------------------------------------- */
function UploadStage({ onIngest }) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [showPaste, setShowPaste] = useState(false);
  const [pasted, setPasted] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const addFiles = useCallback((list) => {
    const imgs = Array.from(list).filter((f) => f.type.startsWith("image/"));
    if (imgs.length === 0) {
      setError("Those didn't look like images — try PNG or JPG screenshots.");
      return;
    }
    setError("");
    setFiles((prev) => [
      ...prev,
      ...imgs.map((f) => ({ name: f.name, size: f.size, url: URL.createObjectURL(f) })),
    ]);
  }, []);

  // Clean up object URLs when this stage unmounts.
  useEffect(() => {
    return () => files.forEach((f) => f.url && URL.revokeObjectURL(f.url));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const removeFile = (idx) => {
    setFiles((prev) => {
      const next = [...prev];
      const [gone] = next.splice(idx, 1);
      if (gone?.url) URL.revokeObjectURL(gone.url);
      return next;
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
  };

  const start = (mode) => {
    if (mode === "images") {
      const seed = files.map((f) => f.name + f.size).join("|");
      onIngest({ mode, files, seed, sourceLabel: `${files.length} chat screenshot${files.length > 1 ? "s" : ""} (auto-OCR)` });
    } else if (mode === "text") {
      onIngest({ mode, files: [], seed: pasted.slice(0, 200), sourceLabel: "Pasted transcript" });
    } else {
      onIngest({ mode: "sample", files: [], seed: "", sourceLabel: "Sample group chat" });
    }
  };

  const canStart = files.length > 0 || (showPaste && pasted.trim().length > 0);

  return (
    <div className="animate-fade-up">
      {/* Hero copy */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold ring-1 ring-teal-600/10 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          From group-chat chaos to a real plan
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-stone-800 leading-[1.05]">
          Drop your trip group chat.
          <br />
          <span className="text-teal-700">Get a real itinerary.</span>
        </h1>
        <p className="mt-4 text-stone-500 text-base sm:text-lg leading-relaxed">
          Ramblin reads your screenshots, figures out where everyone actually wants to go,
          researches it, and builds a beautiful day-by-day plan.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-5 max-w-4xl mx-auto">
        {/* Dropzone */}
        <div className="lg:col-span-3">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={cx(
              "relative cursor-pointer rounded-3xl border-2 border-dashed p-8 sm:p-10 text-center transition-all duration-200 bg-white",
              dragging
                ? "border-teal-500 bg-teal-50/60 scale-[1.01]"
                : "border-stone-300 hover:border-teal-400 hover:bg-stone-50/60"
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
            <div
              className="mx-auto grid place-items-center w-16 h-16 rounded-2xl mb-4 shadow-sm"
              style={{ background: "linear-gradient(135deg,#0f766e,#0e7490)" }}
            >
              <Upload className="w-7 h-7 text-white" strokeWidth={2.2} />
            </div>
            <p className="font-semibold text-stone-800 text-lg">
              Drag &amp; drop chat screenshots
            </p>
            <p className="text-stone-400 text-sm mt-1">
              or <span className="text-teal-700 font-semibold">browse files</span> · PNG, JPG · multiple welcome
            </p>

            {error && (
              <div className="mt-4 inline-flex items-center gap-2 text-sm text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg ring-1 ring-amber-200">
                <Info className="w-4 h-4" />
                {error}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {files.length > 0 && (
            <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3 animate-fade">
              {files.map((f, i) => (
                <div
                  key={i}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden ring-1 ring-stone-200 bg-stone-100"
                >
                  <img src={f.url} alt={f.name} className="w-full h-full object-cover" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(i);
                    }}
                    className="absolute top-1.5 right-1.5 grid place-items-center w-6 h-6 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/75"
                    aria-label="Remove screenshot"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {files.length > 0 && (
            <div className="mt-5 flex justify-center">
              <PrimaryButton onClick={() => start("images")}>
                <Wand2 className="w-4.5 h-4.5" />
                Extract transcript from {files.length} image{files.length > 1 ? "s" : ""}
                <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
            </div>
          )}
        </div>

        {/* Side panel: paste fallback + sample */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Card className="p-5">
            <button
              onClick={() => setShowPaste((s) => !s)}
              className="w-full flex items-center justify-between text-left"
            >
              <span className="flex items-center gap-2.5">
                <span className="grid place-items-center w-8 h-8 rounded-lg bg-stone-100 text-stone-600">
                  <ClipboardPaste className="w-4 h-4" />
                </span>
                <span className="font-semibold text-stone-700 text-sm">
                  Paste raw text / transcript
                </span>
              </span>
              <ChevronRight
                className={cx(
                  "w-4 h-4 text-stone-400 transition-transform",
                  showPaste && "rotate-90"
                )}
              />
            </button>

            {showPaste && (
              <div className="mt-3 animate-fade">
                <textarea
                  value={pasted}
                  onChange={(e) => setPasted(e.target.value)}
                  placeholder={"Sarah: omg we HAVE to plan this trip\nJohn: somewhere with cheap food pls\n..."}
                  rows={5}
                  className="w-full text-sm rounded-xl border border-stone-200 bg-stone-50 p-3 text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-400 resize-none"
                />
                <PrimaryButton
                  onClick={() => start("text")}
                  disabled={!pasted.trim()}
                  className="w-full mt-3 py-2.5"
                >
                  <FileText className="w-4 h-4" />
                  Use this text
                </PrimaryButton>
              </div>
            )}
          </Card>

          <Card className="p-5 bg-stone-50/70">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="grid place-items-center w-8 h-8 rounded-lg bg-teal-100 text-teal-700">
                <PartyPopper className="w-4 h-4" />
              </span>
              <span className="font-semibold text-stone-700 text-sm">No screenshots handy?</span>
            </div>
            <p className="text-sm text-stone-500 leading-relaxed mb-3">
              Spin up a realistic sample chat and watch the whole flow end-to-end.
            </p>
            <GhostButton onClick={() => start("sample")} className="w-full">
              <Sparkles className="w-4 h-4 text-teal-600" />
              Try a sample chat
            </GhostButton>
          </Card>

          <div className="text-xs text-stone-400 leading-relaxed px-1">
            <span className="inline-flex items-center gap-1 font-medium text-stone-500">
              <Info className="w-3.5 h-3.5" /> Demo mode
            </span>{" "}
            — OCR &amp; web search are simulated locally. No data leaves your browser.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   STAGE 2 — PARSING (mock OCR → editable Markdown)
---------------------------------------------------------------------------- */
const OCR_STEPS = [
  "Reading image pixels",
  "Detecting message bubbles",
  "Recognizing usernames & timestamps",
  "Transcribing message text",
  "Formatting as Markdown",
];

function ParsingStage({ scenario, files, sourceLabel, markdown, setMarkdown, onBack, onContinue }) {
  const [scanning, setScanning] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
  const [tab, setTab] = useState("edit"); // 'edit' | 'preview'

  useEffect(() => {
    setScanning(true);
    setStepIdx(0);
    const timers = [];
    OCR_STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setStepIdx(i + 1), 420 * (i + 1)));
    });
    timers.push(setTimeout(() => setScanning(false), 420 * OCR_STEPS.length + 500));
    return () => timers.forEach(clearTimeout);
  }, [scenario.id]);

  const thumbs = files.length > 0 ? files : null;

  return (
    <div className="animate-fade-up max-w-5xl mx-auto">
      <SectionTitle icon={ScanText} hint={scanning ? "working…" : "done — edit anything"}>
        Extracted transcript
      </SectionTitle>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Left — sources being scanned */}
        <div className="lg:col-span-2">
          <Card className="p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-stone-400 mb-3">
              {thumbs ? "Source screenshots" : "Source"}
            </div>

            {thumbs ? (
              <div className="grid grid-cols-3 gap-2.5">
                {thumbs.map((f, i) => (
                  <div
                    key={i}
                    className="relative aspect-[3/4] rounded-lg overflow-hidden ring-1 ring-stone-200 bg-stone-100"
                  >
                    <img src={f.url} alt="" className="w-full h-full object-cover" />
                    {scanning && (
                      <div className="absolute inset-0 bg-teal-900/10">
                        <div
                          className="absolute left-0 right-0 h-8"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(20,184,166,0) 0%, rgba(20,184,166,0.55) 50%, rgba(20,184,166,0) 100%)",
                            animation: "ramblin-scan 1.4s ease-in-out infinite",
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg ring-1 ring-stone-200 bg-stone-50 p-4">
                <div className="flex items-center gap-2 text-stone-500 text-sm font-medium mb-2">
                  <FileText className="w-4 h-4" /> {sourceLabel}
                </div>
                <div className="space-y-2">
                  <SkeletonLine w="90%" />
                  <SkeletonLine w="75%" />
                  <SkeletonLine w="82%" />
                </div>
              </div>
            )}

            {/* OCR step checklist */}
            <div className="mt-4 space-y-2">
              {OCR_STEPS.map((label, i) => {
                const done = i < stepIdx;
                const active = i === stepIdx && scanning;
                return (
                  <div key={label} className="flex items-center gap-2.5 text-sm">
                    <span className="grid place-items-center w-5 h-5 shrink-0">
                      {done ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-teal-600" />
                      ) : active ? (
                        <Loader2 className="w-4 h-4 text-teal-500 animate-spin" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-stone-200" />
                      )}
                    </span>
                    <span className={cx(done ? "text-stone-600" : active ? "text-stone-700 font-medium" : "text-stone-300")}>
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Participants detected */}
          {!scanning && (
            <Card className="p-5 mt-4 animate-fade">
              <div className="text-xs font-semibold uppercase tracking-wide text-stone-400 mb-3">
                Participants detected
              </div>
              <div className="flex flex-wrap gap-2">
                {scenario.participants.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-stone-50 ring-1 ring-stone-200"
                  >
                    <Avatar {...p} size={24} />
                    <span className="text-sm font-medium text-stone-600">{p.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Right — markdown editor / preview */}
        <div className="lg:col-span-3">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-stone-100 bg-stone-50/60">
              <div className="flex items-center gap-1 bg-stone-100 rounded-lg p-0.5">
                <button
                  onClick={() => setTab("edit")}
                  className={cx(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold transition-colors",
                    tab === "edit" ? "bg-white text-stone-800 shadow-sm" : "text-stone-500 hover:text-stone-700"
                  )}
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => setTab("preview")}
                  className={cx(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold transition-colors",
                    tab === "preview" ? "bg-white text-stone-800 shadow-sm" : "text-stone-500 hover:text-stone-700"
                  )}
                >
                  <Eye className="w-3.5 h-3.5" /> Preview
                </button>
              </div>
              <span className="text-xs text-stone-400 font-medium hidden sm:flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" /> transcript.md
              </span>
            </div>

            <div className="relative" style={{ minHeight: 420 }}>
              {scanning ? (
                <div className="p-5 space-y-3">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="space-y-1.5">
                      <SkeletonLine w={`${30 + ((i * 13) % 30)}%`} h={10} />
                      <SkeletonLine w={`${60 + ((i * 17) % 35)}%`} />
                    </div>
                  ))}
                </div>
              ) : tab === "edit" ? (
                <textarea
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  spellCheck={false}
                  className="w-full h-full p-5 font-mono text-[13px] leading-relaxed text-stone-700 resize-none focus:outline-none"
                  style={{ minHeight: 420 }}
                />
              ) : (
                <div className="p-5 overflow-auto" style={{ maxHeight: 460 }}>
                  <MarkdownPreview markdown={markdown} participants={scenario.participants} />
                </div>
              )}
            </div>
          </Card>

          <div className="flex items-center justify-between mt-5">
            <GhostButton onClick={onBack}>
              <ArrowLeft className="w-4 h-4" /> Back
            </GhostButton>
            <PrimaryButton onClick={onContinue} disabled={scanning}>
              Looks right — research it
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Lightweight, dependency-free Markdown preview tuned for our transcript shape. */
function MarkdownPreview({ markdown, participants }) {
  const colorFor = (name) => participants.find((p) => name?.startsWith(p.name))?.color || "#0f766e";
  const lines = markdown.split("\n");
  const out = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith("# ")) {
      out.push(
        <h2 key={key++} className="font-display text-xl font-semibold text-stone-800 mb-2">
          {line.slice(2)}
        </h2>
      );
      continue;
    }
    if (line === "---") {
      out.push(<hr key={key++} className="my-3 border-stone-100" />);
      continue;
    }
    // A "**Name** · *time*" header line
    const header = line.match(/^\*\*(.+?)\*\*\s*·\s*\*(.+?)\*/);
    if (header) {
      const name = header[1];
      const time = header[2];
      const body = (lines[i + 1] || "").trim();
      out.push(
        <div key={key++} className="flex items-start gap-2.5 mb-3">
          <div
            className="grid place-items-center w-7 h-7 rounded-full text-white text-[10px] font-semibold shrink-0 mt-0.5"
            style={{ background: colorFor(name) }}
          >
            {name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold text-stone-800">{name}</span>
              <span className="text-[11px] text-stone-400">{time}</span>
            </div>
            <div className="text-sm text-stone-600">{body}</div>
          </div>
        </div>
      );
      i++; // consumed body line
      continue;
    }
    // Metadata lines like **Channel:** ...
    out.push(
      <p key={key++} className="text-sm text-stone-500">
        {line.replace(/\*\*/g, "").replace(/\*/g, "")}
      </p>
    );
  }
  return <div>{out}</div>;
}

/* ----------------------------------------------------------------------------
   STAGE 3 — RESEARCH (mock live web search)
---------------------------------------------------------------------------- */
function ResearchStage({ scenario, markdown, onBack, onContinue }) {
  const { research } = scenario;
  const [revealed, setRevealed] = useState(0); // how many sources have "loaded"
  const [done, setDone] = useState(false);
  const [typed, setTyped] = useState("");

  const detected = useMemo(() => extractPlaces(markdown), [markdown]);

  // Typewriter for the query.
  useEffect(() => {
    setTyped("");
    let i = 0;
    const q = research.query;
    const id = setInterval(() => {
      i++;
      setTyped(q.slice(0, i));
      if (i >= q.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [research.query]);

  // Stagger the "sources" then flip to results.
  useEffect(() => {
    setRevealed(0);
    setDone(false);
    const timers = [];
    research.sources.forEach((_, i) => {
      timers.push(setTimeout(() => setRevealed(i + 1), 650 + i * 620));
    });
    timers.push(
      setTimeout(() => setDone(true), 650 + research.sources.length * 620 + 500)
    );
    return () => timers.forEach(clearTimeout);
  }, [scenario.id, research.sources]);

  return (
    <div className="animate-fade-up max-w-5xl mx-auto">
      {/* Destinations extracted */}
      <Card className="p-5 mb-5">
        <SectionTitle icon={MapPin} hint="from your transcript">
          Destinations on the table
        </SectionTitle>
        <div className="flex flex-wrap gap-3">
          {scenario.candidates.map((c) => (
            <div
              key={c.name}
              className={cx(
                "flex items-center gap-3 pl-3 pr-4 py-2.5 rounded-xl ring-1 transition-all",
                c.winner
                  ? "bg-teal-50 ring-teal-300 shadow-sm"
                  : "bg-stone-50 ring-stone-200"
              )}
            >
              <span className="text-2xl">{c.emoji}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className={cx("font-semibold", c.winner ? "text-teal-800" : "text-stone-700")}>
                    {c.name}
                  </span>
                  {c.winner && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-teal-700 bg-white px-1.5 py-0.5 rounded-full ring-1 ring-teal-200">
                      <Trophy className="w-3 h-3" /> Winner
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Users className="w-3 h-3 text-stone-400" />
                  <span className="text-xs text-stone-500">{c.votes} vote{c.votes !== 1 ? "s" : ""}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {detected.length > 0 && (
          <div className="mt-3 text-xs text-stone-400">
            Detected in transcript:{" "}
            {detected.map((d, i) => (
              <span key={d.name} className="text-stone-500 font-medium">
                {d.emoji} {d.name}
                {i < detected.length - 1 ? " · " : ""}
              </span>
            ))}
          </div>
        )}
      </Card>

      {/* The live search */}
      <Card className="p-5 mb-5">
        <div className="flex items-center gap-2 rounded-xl ring-1 ring-stone-200 bg-stone-50 px-4 py-3">
          <Search className="w-4.5 h-4.5 text-teal-600 shrink-0" />
          <span className="text-sm text-stone-700 font-medium flex-1 truncate">
            {typed}
            {!done && <span className="inline-block w-1.5 h-4 bg-teal-500 ml-0.5 align-middle animate-pulse" />}
          </span>
          {!done ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> searching
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
              <Globe className="w-3.5 h-3.5" /> {research.sources.length} sources
            </span>
          )}
        </div>

        {/* Source rows */}
        <div className="mt-4 space-y-2.5">
          {research.sources.map((s, i) => {
            const loaded = i < revealed;
            return (
              <div
                key={s.name}
                className={cx(
                  "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-all duration-300",
                  loaded ? "bg-white ring-1 ring-stone-100" : "opacity-50"
                )}
              >
                <span className="grid place-items-center w-5 h-5 shrink-0 mt-0.5">
                  {loaded ? (
                    <CheckCircle2 className="w-4.5 h-4.5 text-teal-600" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-stone-300 animate-spin" />
                  )}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-stone-700 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-stone-400" />
                    {s.name}
                  </div>
                  {loaded && (
                    <div className="text-xs text-stone-500 mt-0.5 animate-fade">{s.snippet}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Results */}
      {done ? (
        <div className="space-y-5 animate-fade-up">
          {/* Summary */}
          <Card className="p-5">
            <div className="flex items-start gap-3">
              <span className="text-3xl shrink-0">{scenario.emoji}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-stone-800">
                  {scenario.city}
                  <span className="text-stone-400 font-sans text-base font-medium">
                    {" "}
                    · {scenario.region}
                  </span>
                </h3>
                <p className="text-stone-600 mt-1.5 leading-relaxed text-[15px]">
                  {research.summary}
                </p>
              </div>
            </div>
          </Card>

          {/* Attractions */}
          <div>
            <SectionTitle icon={Star}>Top attractions</SectionTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {research.attractions.map((a, i) => (
                <Card
                  key={a.name}
                  className="p-4 hover:shadow-md transition-shadow animate-fade-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
                      {a.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                      <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500" />
                      {a.rating}
                    </span>
                  </div>
                  <div className="font-semibold text-stone-800">{a.name}</div>
                  <p className="text-sm text-stone-500 mt-1 leading-snug">{a.blurb}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Best time + Costs */}
          <div className="grid lg:grid-cols-2 gap-5">
            <Card className="p-5">
              <SectionTitle icon={CloudSun}>Best time to visit</SectionTitle>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg font-semibold text-stone-800">{research.bestTime.window}</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">{research.bestTime.blurb}</p>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-xl bg-stone-50 ring-1 ring-stone-100 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 font-medium mb-1">
                    <Thermometer className="w-3.5 h-3.5" /> Your dates
                  </div>
                  <div className="text-sm font-semibold text-stone-700">{research.bestTime.temp}</div>
                </div>
                <div className="rounded-xl bg-stone-50 ring-1 ring-stone-100 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 font-medium mb-1">
                    <Users className="w-3.5 h-3.5" /> Crowds
                  </div>
                  <div className="text-sm font-medium text-stone-600 leading-snug">{research.bestTime.crowd}</div>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <SectionTitle icon={Wallet} hint={research.costs.level}>
                Average costs
              </SectionTitle>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-display text-3xl font-semibold text-teal-700">{research.costs.perDay}</span>
                <span className="text-sm text-stone-400">/ day, all in</span>
              </div>
              <div className="space-y-2">
                {research.costs.items.map((it) => {
                  const Icon = it.icon;
                  return (
                    <div key={it.label} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-stone-600">
                        <Icon className="w-4 h-4 text-stone-400" />
                        {it.label}
                      </span>
                      <span className="font-semibold text-stone-700">{it.amount}</span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Hidden gems */}
          <div>
            <SectionTitle icon={Gem} hint="the stuff guidebooks bury">
              Hidden gems
            </SectionTitle>
            <div className="grid sm:grid-cols-3 gap-3">
              {research.hiddenGems.map((g, i) => (
                <Card
                  key={g.name}
                  className="p-4 animate-fade-up"
                  style={{
                    animationDelay: `${i * 60}ms`,
                    background: "linear-gradient(135deg,#ffffff, #f0fdfa)",
                  }}
                >
                  <Gem className="w-5 h-5 text-teal-600 mb-2" />
                  <div className="font-semibold text-stone-800 text-sm">{g.name}</div>
                  <p className="text-sm text-stone-500 mt-1 leading-snug">{g.blurb}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <GhostButton onClick={onBack}>
              <ArrowLeft className="w-4 h-4" /> Back
            </GhostButton>
            <PrimaryButton onClick={onContinue}>
              Compare with the group's wishlist
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
          </div>
        </div>
      ) : (
        // Skeleton while "searching"
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="p-4">
              <SkeletonLine w="40%" h={10} />
              <div className="mt-3 space-y-2">
                <SkeletonLine w="80%" />
                <SkeletonLine w="95%" />
                <SkeletonLine w="60%" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------------------
   STAGE 4 — COMPARISON / ALIGNMENT MATRIX
---------------------------------------------------------------------------- */
function ScoreGauge({ score }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setShown(score), 120);
    return () => clearTimeout(id);
  }, [score]);
  const r = 42;
  const c = 2 * Math.PI * r;
  const offset = c - (shown / 100) * c;
  return (
    <div className="relative grid place-items-center w-32 h-32">
      <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e7e5e4" strokeWidth="9" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#0d9488"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-3xl font-semibold text-stone-800">{shown}%</span>
        <span className="text-[10px] uppercase tracking-wide font-bold text-stone-400">aligned</span>
      </div>
    </div>
  );
}

function ComparisonStage({ scenario, onBack, onContinue }) {
  const [building, setBuilding] = useState(false);

  const counts = useMemo(() => {
    const c = { great: 0, good: 0, partial: 0 };
    scenario.alignment.forEach((a) => (c[a.verdict] = (c[a.verdict] || 0) + 1));
    return c;
  }, [scenario]);

  const proceed = () => {
    setBuilding(true);
    setTimeout(onContinue, 1100);
  };

  return (
    <div className="animate-fade-up max-w-5xl mx-auto">
      <SectionTitle icon={BadgeCheck} hint="what they wanted vs. what Kyoto/Lisbon delivers">
        Alignment matrix
      </SectionTitle>

      {/* Top summary band */}
      <Card className="p-5 mb-5">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <ScoreGauge score={scenario.alignmentScore} />
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-display text-2xl font-semibold text-stone-800">
              {scenario.city} fits this crew {scenario.alignmentScore >= 90 ? "remarkably" : "really"} well.
            </h3>
            <p className="text-stone-500 mt-1 leading-relaxed">
              We mapped every preference from the chat against what {scenario.city} actually offers.
            </p>
            <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full" style={{ background: VERDICTS.great.bg, color: VERDICTS.great.text }}>
                <CheckCircle2 className="w-4 h-4" /> {counts.great} great
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full" style={{ background: VERDICTS.good.bg, color: VERDICTS.good.text }}>
                <ThumbsUp className="w-4 h-4" /> {counts.good} good
              </span>
              {counts.partial > 0 && (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full" style={{ background: VERDICTS.partial.bg, color: VERDICTS.partial.text }}>
                  <Info className="w-4 h-4" /> {counts.partial} partial
                </span>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Matrix */}
      <Card className="overflow-hidden">
        {/* header row (desktop) */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-stone-50/70 border-b border-stone-100 text-xs font-bold uppercase tracking-wide text-stone-400">
          <div className="col-span-3">Who</div>
          <div className="col-span-3">Wanted</div>
          <div className="col-span-4">{scenario.city} offers</div>
          <div className="col-span-2 text-right">Verdict</div>
        </div>

        <div className="divide-y divide-stone-100">
          {scenario.alignment.map((row, i) => {
            const person = scenario.participants.find((p) => p.name === row.person);
            const v = VERDICTS[row.verdict];
            return (
              <div
                key={i}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 items-center hover:bg-stone-50/50 transition-colors animate-fade-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="md:col-span-3 flex items-center gap-2.5">
                  {person && <Avatar {...person} size={32} />}
                  <span className="font-semibold text-stone-700">{row.person}</span>
                </div>
                <div className="md:col-span-3 flex items-center gap-2">
                  <Quote className="w-3.5 h-3.5 text-stone-300 shrink-0 md:hidden" />
                  <span className="text-sm text-stone-600 font-medium">"{row.want}"</span>
                </div>
                <div className="md:col-span-4 flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-teal-400 shrink-0 hidden md:block" />
                  <span className="text-sm text-stone-600">{row.offer}</span>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <div className="inline-flex flex-col items-start md:items-end gap-1.5">
                    <VerdictBadge verdict={row.verdict} />
                    <div className="w-24 h-1.5 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${v.score}%`, background: v.bar }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="flex items-center justify-between mt-5">
        <GhostButton onClick={onBack}>
          <ArrowLeft className="w-4 h-4" /> Back
        </GhostButton>
        <PrimaryButton onClick={proceed} disabled={building}>
          {building ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Building your itinerary…
            </>
          ) : (
            <>
              Build the itinerary
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </PrimaryButton>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   STAGE 5 — ITINERARY
---------------------------------------------------------------------------- */
function ItineraryStage({ scenario, onBack, onRestart }) {
  const [copied, setCopied] = useState(false);
  const md = useMemo(() => buildItineraryMarkdown(scenario), [scenario]);
  const activitiesTotal = useMemo(() => totalActivities(scenario), [scenario]);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
    } catch {
      // Fallback for browsers without async clipboard access.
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
        /* no-op */
      }
      document.body.removeChild(ta);
    }
  };

  const download = () => {
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Ramblin-${scenario.city.replace(/\s+/g, "-")}-itinerary.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="animate-fade-up max-w-4xl mx-auto">
      {/* Hero */}
      <div
        className="relative rounded-3xl overflow-hidden text-white p-7 sm:p-9 shadow-lg"
        style={{ background: scenario.heroGradient }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.5), transparent 45%)",
          }}
        />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 backdrop-blur px-3 py-1 rounded-full mb-3">
            <PartyPopper className="w-3.5 h-3.5" /> Itinerary ready
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            {scenario.tripTitle}
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-sm text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> {scenario.city}, {scenario.region}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4" /> {scenario.dates}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4" /> {scenario.partySize}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="w-4 h-4" /> {scenario.research.costs.perDay}
            </span>
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 my-5">
        <div className="flex items-center gap-2 text-sm text-stone-500">
          <Trophy className="w-4 h-4 text-teal-600" />
          <span>
            <span className="font-semibold text-stone-700">{scenario.alignmentScore}% group alignment</span>{" "}
            · {scenario.itinerary.length} days · ~${activitiesTotal} pp in activities
          </span>
        </div>
        <div className="flex items-center gap-2">
          <GhostButton onClick={copy}>
            {copied ? (
              <>
                <Check className="w-4 h-4 text-teal-600" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copy
              </>
            )}
          </GhostButton>
          <PrimaryButton onClick={download} className="py-2.5">
            <Download className="w-4 h-4" /> Download Markdown
          </PrimaryButton>
        </div>
      </div>

      {/* Day cards */}
      <div className="space-y-5">
        {scenario.itinerary.map((day, di) => (
          <Card
            key={day.day}
            className="overflow-hidden animate-fade-up"
            style={{ animationDelay: `${di * 80}ms` }}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-stone-100">
              <div
                className="grid place-items-center w-11 h-11 rounded-xl text-white font-display font-semibold shadow-sm shrink-0"
                style={{ background: scenario.heroGradient }}
              >
                <span className="text-[10px] font-bold uppercase tracking-wide opacity-80 -mb-1">Day</span>
                <span className="text-lg leading-none">{day.day}</span>
              </div>
              <div>
                <h4 className="font-semibold text-stone-800">{day.title}</h4>
                <p className="text-sm text-stone-400">{day.vibe}</p>
              </div>
            </div>

            <div className="p-5">
              <ol className="relative">
                {day.items.map((it, ii) => {
                  const Icon = iconForType(it.type);
                  const last = ii === day.items.length - 1;
                  return (
                    <li key={ii} className="relative flex gap-4 pb-5 last:pb-0">
                      {/* timeline rail */}
                      {!last && (
                        <span className="absolute left-[18px] top-9 bottom-0 w-px bg-stone-200" />
                      )}
                      <div className="relative z-10 grid place-items-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-600/10 shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={2.2} />
                      </div>
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-xs font-bold text-teal-700 tabular-nums shrink-0">
                              {it.time}
                            </span>
                            <span className="font-semibold text-stone-800 truncate">{it.title}</span>
                          </div>
                          <span
                            className={cx(
                              "text-xs font-semibold shrink-0 px-2 py-0.5 rounded-full",
                              it.cost > 0 ? "text-stone-600 bg-stone-100" : "text-teal-700 bg-teal-50"
                            )}
                          >
                            {it.cost > 0 ? `$${it.cost}` : "Free"}
                          </span>
                        </div>
                        <p className="text-sm text-stone-500 mt-0.5">{it.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>
        ))}
      </div>

      {/* Footer actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-6 border-t border-stone-200">
        <GhostButton onClick={onBack}>
          <ArrowLeft className="w-4 h-4" /> Back to matrix
        </GhostButton>
        <div className="flex items-center gap-2">
          <GhostButton onClick={copy}>
            {copied ? <Check className="w-4 h-4 text-teal-600" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied!" : "Copy to clipboard"}
          </GhostButton>
          <PrimaryButton onClick={onRestart} className="py-2.5">
            <RotateCcw className="w-4 h-4" /> Plan another trip
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   ROOT
---------------------------------------------------------------------------- */
export default function Ramblin() {
  const [stage, setStage] = useState("upload");
  const [scenario, setScenario] = useState(null);
  const [markdown, setMarkdown] = useState("");
  const [files, setFiles] = useState([]);
  const [sourceLabel, setSourceLabel] = useState("");

  // Revoke any object URLs we own on unmount.
  useEffect(() => {
    return () => files.forEach((f) => f.url && URL.revokeObjectURL(f.url));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  const ingest = useCallback(({ seed, files: incoming, sourceLabel: label }) => {
    const picked = pickScenario(seed);
    setScenario(picked);
    setMarkdown(buildTranscriptMarkdown(picked, label));
    setFiles(incoming || []);
    setSourceLabel(label);
    setStage("parsing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const go = useCallback((next) => {
    setStage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const restart = useCallback(() => {
    files.forEach((f) => f.url && URL.revokeObjectURL(f.url));
    setScenario(null);
    setMarkdown("");
    setFiles([]);
    setSourceLabel("");
    setStage("upload");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [files]);

  return (
    <div className="min-h-full text-stone-800">
      {/* Keyframes that aren't expressible as utilities. */}
      <style>{`
        @keyframes ramblin-scan {
          0% { top: -10%; }
          100% { top: 100%; }
        }
        .w-4\\.5 { width: 1.125rem; }
        .h-4\\.5 { height: 1.125rem; }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur bg-stone-50/80 border-b border-stone-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button onClick={restart} className="cursor-pointer" aria-label="Ramblin home">
            <Logo />
          </button>
          {stage !== "upload" && (
            <GhostButton onClick={restart} className="py-2 px-3 text-sm">
              <RotateCcw className="w-4 h-4" /> New trip
            </GhostButton>
          )}
        </div>
      </header>

      {/* Stepper (hidden on the very first screen for a cleaner hero) */}
      {stage !== "upload" && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
          <Stepper current={stage} />
        </div>
      )}

      {/* Stage content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {stage === "upload" && <UploadStage onIngest={ingest} />}

        {stage === "parsing" && scenario && (
          <ParsingStage
            scenario={scenario}
            files={files}
            sourceLabel={sourceLabel}
            markdown={markdown}
            setMarkdown={setMarkdown}
            onBack={restart}
            onContinue={() => go("research")}
          />
        )}

        {stage === "research" && scenario && (
          <ResearchStage
            scenario={scenario}
            markdown={markdown}
            onBack={() => go("parsing")}
            onContinue={() => go("comparison")}
          />
        )}

        {stage === "comparison" && scenario && (
          <ComparisonStage
            scenario={scenario}
            onBack={() => go("research")}
            onContinue={() => go("itinerary")}
          />
        )}

        {stage === "itinerary" && scenario && (
          <ItineraryStage
            scenario={scenario}
            onBack={() => go("comparison")}
            onRestart={restart}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs text-stone-400">
          <Compass className="w-3.5 h-3.5" />
          Ramblin — group chats into great trips · demo with simulated OCR &amp; search
        </div>
      </footer>
    </div>
  );
}
