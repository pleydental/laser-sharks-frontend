// src/pages/WeeklyMatchupRecaps.js
import React, { useMemo, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import middleFingerBtn from "../assets/middle-finger-button.png";

// 🔁 Week 1 GIFs (placed in: src/assets/weekly-recaps)
import w1gif1 from "../assets/weekly-recaps/week-1-loop-1.gif";
import w1gif2 from "../assets/weekly-recaps/week-1-loop-2.gif";
import w1gif3 from "../assets/weekly-recaps/week-1-loop-3.gif";
import w1gif4 from "../assets/weekly-recaps/week-1-loop-4.gif";
import w1gif5 from "../assets/weekly-recaps/week-1-loop-5.gif";
import w1gif6 from "../assets/weekly-recaps/week-1-loop-6.gif";
import w1gif7 from "../assets/weekly-recaps/week-1-loop-7.gif";
import w1gif8 from "../assets/weekly-recaps/week-1-loop-8.gif";
import w1gif9 from "../assets/weekly-recaps/week-1-loop-9.gif";
import w1gif10 from "../assets/weekly-recaps/week-1-loop-10.gif";
import w1gif11 from "../assets/weekly-recaps/week-1-loop-11.gif";
import w2gif1 from "../assets/weekly-recaps/week-2-loop-1.gif";
import w2gif2 from "../assets/weekly-recaps/week-2-loop-2.gif";
import w2gif3 from "../assets/weekly-recaps/week-2-loop-3.gif";
import w2gif4 from "../assets/weekly-recaps/week-2-loop-4.gif";
import w2gif5 from "../assets/weekly-recaps/week-2-loop-5.gif";
import w2gif6 from "../assets/weekly-recaps/week-2-loop-6.gif";
import w2gif7 from "../assets/weekly-recaps/week-2-loop-7.gif";
import w2gif8 from "../assets/weekly-recaps/week-2-loop-8.gif";
import w2gif10 from "../assets/weekly-recaps/week-2-loop-10.gif";

/** ---- 2025 WEEK 3 CONTENT ---- */
import w3gif1 from "../assets/weekly-recaps/week-3-loop-1.gif";
import w3gif2 from "../assets/weekly-recaps/week-3-loop-2.gif";
import w3gif3 from "../assets/weekly-recaps/week-3-loop-3.gif";
import w3gif4 from "../assets/weekly-recaps/week-3-loop-4.gif";
import w3gif5 from "../assets/weekly-recaps/week-3-loop-5.gif";
import w3gif6 from "../assets/weekly-recaps/week-3-loop-6.gif";
import w3gif7 from "../assets/weekly-recaps/week-3-loop-7.gif";
import w3gif8 from "../assets/weekly-recaps/week-3-loop-8.gif";
import w3gif10 from "../assets/weekly-recaps/week-3-loop-10.gif";

/** ---- 2025 WEEK 4 CONTENT ---- */
import w4gif1 from "../assets/weekly-recaps/week-4-loop-1.gif";
import w4gif2 from "../assets/weekly-recaps/week-4-loop-2.gif";
import w4gif3 from "../assets/weekly-recaps/week-4-loop-3.gif";
import w4gif4 from "../assets/weekly-recaps/week-4-loop-4.gif";
import w4gif5 from "../assets/weekly-recaps/week-4-loop-5.gif";
import w4gif6 from "../assets/weekly-recaps/week-4-loop-6.gif";
import w4gif7 from "../assets/weekly-recaps/week-4-loop-7.gif";
import w4gif8 from "../assets/weekly-recaps/week-4-loop-8.gif";
import w4gif9 from "../assets/weekly-recaps/week-4-loop-9.gif";

// --- WEEK 5: Bounce Edition (Final JSX Block with Glowing Arrows) ---
import w5gif1 from "../assets/weekly-recaps/week-5-loop-1.gif";
import w5gif2 from "../assets/weekly-recaps/week-5-loop-2.gif";
import w5gif3 from "../assets/weekly-recaps/week-5-loop-3.gif";
import w5gif4 from "../assets/weekly-recaps/week-5-loop-4.gif";
import w5gif5 from "../assets/weekly-recaps/week-5-loop-5.gif";
import w5gif6 from "../assets/weekly-recaps/week-5-loop-6.gif";
import w5gif7 from "../assets/weekly-recaps/week-5-loop-7.gif";
import w5gif8 from "../assets/weekly-recaps/week-5-loop-8.gif";
import w5gif9 from "../assets/weekly-recaps/week-5-loop-9.gif";
import w5gif10 from "../assets/weekly-recaps/week-5-loop-10.gif";
import w5gif11 from "../assets/weekly-recaps/week-5-loop-11.gif";
import w5gif12 from "../assets/weekly-recaps/week-5-loop-12.gif";
import w5gif13 from "../assets/weekly-recaps/week-5-loop-13.gif";
import w5gif14 from "../assets/weekly-recaps/week-5-loop-14.gif";
import w5gif15 from "../assets/weekly-recaps/week-5-loop-15.gif";
import w5gif16 from "../assets/weekly-recaps/week-5-loop-16.gif";

// ---- WEEK 6 AUDIO ----
import week6VO from "../assets/weekly-recaps/week-6-voiceover.mp3";
// ---- WEEK 5 AUDIO ----
import week5VO from "../assets/weekly-recaps/week-5-trump-voiceover.mp3";
// ---- WEEK 7 AUDIO (TopMediai output) ----
import week7VO from "../assets/weekly-recaps/week-7-voiceover.mp3";
// Week 9 audio 
import week9VO from "../assets/weekly-recaps/week9-vo.mp3";


// ---- 2025 WEEK 6 GIFs ----
import w6gif1 from "../assets/weekly-recaps/week-6-loop-1.gif";
import w6gif2 from "../assets/weekly-recaps/week-6-loop-2.gif";
import w6gif3 from "../assets/weekly-recaps/week-6-loop-3.gif";
import w6gif4 from "../assets/weekly-recaps/week-6-loop-4.gif";
import w6gif5 from "../assets/weekly-recaps/week-6-loop-5.gif";
import w6gif6 from "../assets/weekly-recaps/week-6-loop-6.gif";
import w6gif7 from "../assets/weekly-recaps/week-6-loop-7.gif";
import w6gif8 from "../assets/weekly-recaps/week-6-loop-8.gif";
import w6gif9 from "../assets/weekly-recaps/week-6-loop-9.gif";
import w6gif10 from "../assets/weekly-recaps/week-6-loop-10.gif";
import w6gif11 from "../assets/weekly-recaps/week-6-loop-11.gif";
import w6gif12 from "../assets/weekly-recaps/week-6-loop-12.gif";
import w6gif13 from "../assets/weekly-recaps/week-6-loop-13.gif";
import w6gif14 from "../assets/weekly-recaps/week-6-loop-14.gif";

/** ---- 2025 WEEK 7 CONTENT ---- */

// 🎞️ Week 7 GIFs
import w7gif1 from "../assets/weekly-recaps/week-7-loop-1.gif";
import w7gif2 from "../assets/weekly-recaps/week-7-loop-2.gif";
import w7gif3 from "../assets/weekly-recaps/week-7-loop-3.gif";
import w7gif4 from "../assets/weekly-recaps/week-7-loop-4.gif";
import w7gif5 from "../assets/weekly-recaps/week-7-loop-5.gif";
import w7gif6 from "../assets/weekly-recaps/week-7-loop-6.gif";
import w7gif7 from "../assets/weekly-recaps/week-7-loop-7.gif";
import w7gif8 from "../assets/weekly-recaps/week-7-loop-8.gif";
import w7gif9 from "../assets/weekly-recaps/week-7-loop-9.gif";
import w7gif10 from "../assets/weekly-recaps/week-7-loop-10.gif";
import w7gif11 from "../assets/weekly-recaps/week-7-loop-11.gif";

// 🎥 Week 8 media
import week8loop1 from "../assets/weekly-recaps/week-8-loop-1.gif";
import week8loop2 from "../assets/weekly-recaps/week-8-loop-2.gif";
import week8loop9 from "../assets/weekly-recaps/week-8-loop-9.gif";
import week8loop10 from "../assets/weekly-recaps/week-8-loop-10.gif";
import week8shark from "../assets/weekly-recaps/week-8-shark.MP4";
import week8bear from "../assets/weekly-recaps/week-8-bear.MP4";
import week8honey from "../assets/weekly-recaps/week-8-honey.MP4";
import week8lion from "../assets/weekly-recaps/week-8-lion.MP4";
import week8princess from "../assets/weekly-recaps/week-8-princess.MP4";
import week8frog from "../assets/weekly-recaps/week-8-frog.MP4";
import week8VO from "../assets/weekly-recaps/week-8-voiceover.mp3";

// 🎥 Week 9 GIFs  ✅ make names match JSX usage
import w9gif1 from "../assets/weekly-recaps/week-9-loop-1.gif";
import w9gif4 from "../assets/weekly-recaps/week-9-loop-4.gif";
import w9gif5 from "../assets/weekly-recaps/week-9-loop-5.gif";


// 🎥 Week 9 MP4s (lowercase .mp4)
import w9mp4a from "../assets/weekly-recaps/week-9-loop-a.mp4";
import w9mp4b from "../assets/weekly-recaps/week-9-loop-b.mp4";
import w9mp4c from "../assets/weekly-recaps/week-9-loop-c.mp4";
import w9mp4d from "../assets/weekly-recaps/week-9-loop-d.mp4";
import w9mp4e from "../assets/weekly-recaps/week-9-loop-e.mp4";
import w9mp4f from "../assets/weekly-recaps/week-9-loop-f.mp4";

// 🔁 Week 10 media (placed in: src/assets/weekly-recaps)
import w10gif1 from "../assets/weekly-recaps/week-10-loop-1.gif";
import w10gif2 from "../assets/weekly-recaps/week-10-loop-2.gif";
import w10gif4 from "../assets/weekly-recaps/week-10-loop-4.gif";


import w10mp4Cat from "../assets/weekly-recaps/week-10-cat.mp4";
import w10mp4DD from "../assets/weekly-recaps/week-10-dd.mp4";
import w10mp4Debo from "../assets/weekly-recaps/week-10-debo.mp4";
import w10mp4Fischer from "../assets/weekly-recaps/week-10-fischer.mp4";
import w10mp4Gus from "../assets/weekly-recaps/week-10-gus.mp4";
import w10mp4JD from "../assets/weekly-recaps/week-10-JD.mp4";
import w10mp4Marcello from "../assets/weekly-recaps/week-10-marcello.mp4";
import w10mp4Mark from "../assets/weekly-recaps/week-10-mark.mp4";
import w10mp4Matt from "../assets/weekly-recaps/week-10-matt.mp4";
import w10mp4McCool from "../assets/weekly-recaps/week-10-mcccol.mp4";
import w10mp4Mish from "../assets/weekly-recaps/week-10-mish.mp4";
import w10mp4Scham from "../assets/weekly-recaps/week-10-scham.mp4";
import w10mp4Shaw from "../assets/weekly-recaps/week-10-shaw.mp4";

// 🔁 Week 11 media (placed in: src/assets/weekly-recaps)
import w11gif1 from "../assets/weekly-recaps/week-11-loop-1.gif";
import w11gif2 from "../assets/weekly-recaps/week-11-loop-2.gif";
import w11gif3 from "../assets/weekly-recaps/week-11-loop-3.gif";
import w11gif4 from "../assets/weekly-recaps/week-11-loop-4.gif";
import w11gif5 from "../assets/weekly-recaps/week-11-loop-5.gif";
import w11gif6 from "../assets/weekly-recaps/week-11-loop-6.gif";
import w11gif7 from "../assets/weekly-recaps/week-11-loop-7.gif";
import w11gif8 from "../assets/weekly-recaps/week-11-loop-8.gif";
import w11gif9 from "../assets/weekly-recaps/week-11-loop-9.gif";

// 🗓 2025 WEEK 12 MEDIA (2 PNGs + 9 GIFs)

// PNGs

import shaw1 from "../assets/weekly-recaps/shaw-1.png";
import shaw2 from "../assets/weekly-recaps/shaw-2.png";


// GIFs
import w12gif1 from "../assets/weekly-recaps/week-12-loop-1.gif";
import w12gif2 from "../assets/weekly-recaps/week-12-loop-2.gif";
import w12gif3 from "../assets/weekly-recaps/week-12-loop-3.gif";
import w12gif4 from "../assets/weekly-recaps/week-12-loop-4.gif";
import w12gif5 from "../assets/weekly-recaps/week-12-loop-5.gif";
import w12gif6 from "../assets/weekly-recaps/week-12-loop-6.gif";
import w12gif7 from "../assets/weekly-recaps/week-12-loop-7.gif";
import w12gif8 from "../assets/weekly-recaps/week-12-loop-8.gif";
import w12gif9 from "../assets/weekly-recaps/week-12-loop-9.gif";

// 🗓 2025 WEEK 13 MEDIA
import w13gif1 from "../assets/weekly-recaps/week-13-loop-1.gif";
import w13gif2 from "../assets/weekly-recaps/week-13-loop-2.gif";
import w13gif3 from "../assets/weekly-recaps/week-13-loop-3.gif";
import w13gif4 from "../assets/weekly-recaps/week-13-loop-4.gif";
import w13gif5 from "../assets/weekly-recaps/week-13-loop-5.gif";
import w13gif6 from "../assets/weekly-recaps/week-13-loop-6.gif";
import w13gif7 from "../assets/weekly-recaps/week-13-loop-7.gif";
import w13gif8 from "../assets/weekly-recaps/week-13-loop-8.gif";
import w13gif9 from "../assets/weekly-recaps/week-13-loop-9.gif";

// 🗓 2025 WEEK 14 MEDIA
import w14gif1 from "../assets/weekly-recaps/week-14-loop-1.gif";
import w14gif2 from "../assets/weekly-recaps/week-14-loop-2.gif";
import w14gif3 from "../assets/weekly-recaps/week-14-loop-3.gif";
import w14gif4 from "../assets/weekly-recaps/week-14-loop-4.gif";
import w14gif5 from "../assets/weekly-recaps/week-14-loop-5.gif";
import w14gif6 from "../assets/weekly-recaps/week-14-loop-6.gif";
import w14gif7 from "../assets/weekly-recaps/week-14-loop-7.gif";

import w14Sad from "../assets/weekly-recaps/week-14-sad.mp4";
import w14Nut from "../assets/weekly-recaps/week-14-nut.mp4";
import w14L from "../assets/weekly-recaps/week-14-L.mp4";
import w14Slam from "../assets/weekly-recaps/week-14-slam.mp4";
import w14Punt from "../assets/weekly-recaps/week-14-punt.mp4";
import w14Tackle from "../assets/weekly-recaps/week-14-tackle.mp4";

import w14Tutu from "../assets/weekly-recaps/week-14-tutu.png";

// src/recaps/Recap2025Week15.jsx

import week15Champ from "../assets/weekly-recaps/week-15-champ.mp4";
import week15Loop1 from "../assets/weekly-recaps/week-15-loop-1.gif";
import week15Loop2 from "../assets/weekly-recaps/week-15-loop-2.gif";
import week15Loop3 from "../assets/weekly-recaps/week-15-loop-3.gif";
import week15Loop4 from "../assets/weekly-recaps/week-15-loop-4.gif";
import week15Loop5 from "../assets/weekly-recaps/week-15-loop-5.gif";
import week15Loop6 from "../assets/weekly-recaps/week-15-loop-6.gif";
import week15Loop7 from "../assets/weekly-recaps/week-15-loop-7.gif";
import week15Loop8 from "../assets/weekly-recaps/week-15-loop-8.gif";
import week15Loop9 from "../assets/weekly-recaps/week-15-loop-9.gif";
import week15Loop10 from "../assets/weekly-recaps/week-15-loop-10.gif";
import week15Loop11 from "../assets/weekly-recaps/week-15-loop-11.gif";
import week15Loop12 from "../assets/weekly-recaps/week-15-loop-12.gif";
import week15Tutu from "../assets/weekly-recaps/week-15-tutu.mp4";
import week15TutuBanner from "../assets/weekly-recaps/week-15-tutubanner.mp4";

// src/recaps/Recap2025Week16.jsx

import week17FischerMark from "../assets/weekly-recaps/week-17-fischer-mark.mp4";
import ryanMarcelloBattle from "../assets/weekly-recaps/ryan-marcello-battle.mp4";
import champBrackett from "../assets/weekly-recaps/champ-brackett.mp4";
import tutuBracket from "../assets/weekly-recaps/tutu-bracket.mp4";
import shawTutu from "../assets/weekly-recaps/shaw-tutu.mp4";

import week17Loop1 from "../assets/weekly-recaps/week-17-loop-1.gif";
import week17Loop2 from "../assets/weekly-recaps/week-17-loop-2.gif";
import week17Loop3 from "../assets/weekly-recaps/week-17-loop-3.gif";
import week17Loop4 from "../assets/weekly-recaps/week-17-loop-4.gif";
import week17Loop5 from "../assets/weekly-recaps/week-17-loop-5.gif";
import week17TutuBanner from "../assets/weekly-recaps/week-17-tutubanner.gif";

// 🗓 2026 WEEK 1 MEDIA
import w1_2026loop1 from "../assets/weekly-recaps/2026-week-1-loop-1.webp";
import w1_2026loop2 from "../assets/weekly-recaps/2026-week-1-loop-2.webp";
import w1_2026loop3 from "../assets/weekly-recaps/2026-week-1-loop-3.webp";
import w1_2026loop4 from "../assets/weekly-recaps/2026-week-1-loop-4.webp";
import w1_2026loop5 from "../assets/weekly-recaps/2026-week-1-loop-5.webp";
import w1_2026loop6 from "../assets/weekly-recaps/2026-week-1-loop-6.webp";
import w1_2026loop7 from "../assets/weekly-recaps/2026-week-1-loop-7.webp";

// 🗓 2026 WEEK 2 MEDIA
import w2_2026loop1 from "../assets/weekly-recaps/2026-week-2-loop-1.webp";
import w2_2026loop2 from "../assets/weekly-recaps/2026-week-2-loop-2.webp";
import w2_2026loop3 from "../assets/weekly-recaps/2026-week-2-loop-3.webp";
import w2_2026loop4 from "../assets/weekly-recaps/2026-week-2-loop-4.webp";
import w2_2026loop5 from "../assets/weekly-recaps/2026-week-2-loop-5.webp";
import w2_2026loop6 from "../assets/weekly-recaps/2026-week-2-loop-6.webp";
import w2_2026loop7 from "../assets/weekly-recaps/2026-week-2-loop-7.webp";
import w2_2026loop8 from "../assets/weekly-recaps/2026-week-2-loop-8.webp";
import w2_2026loop9 from "../assets/weekly-recaps/2026-week-2-loop-9.webp";
import w2_2026loop10 from "../assets/weekly-recaps/2026-week-2-loop-10.webp";
import w2_2026loop11 from "../assets/weekly-recaps/2026-week-2-loop-11.webp";
import w2_2026loop12 from "../assets/weekly-recaps/2026-week-2-loop-12.webp";

// 🗓 2026 WEEK 3 MEDIA
import w3_2026loop1 from "../assets/weekly-recaps/2026-week-3-loop-1.webp";
import w3_2026loop2 from "../assets/weekly-recaps/2026-week-3-loop-2.webp";
import w3_2026loop3 from "../assets/weekly-recaps/2026-week-3-loop-3.webp";
import w3_2026loop4 from "../assets/weekly-recaps/2026-week-3-loop-4.webp";
import w3_2026loop5 from "../assets/weekly-recaps/2026-week-3-loop-5.webp";
import w3_2026loop6 from "../assets/weekly-recaps/2026-week-3-loop-6.webp";
import w3_2026loop7 from "../assets/weekly-recaps/2026-week-3-loop-7.webp";
import w3_2026loop8 from "../assets/weekly-recaps/2026-week-3-loop-8.webp";
import w3_2026loop9 from "../assets/weekly-recaps/2026-week-3-loop-9.webp";

// 🗓 2026 WEEK 4 MEDIA
import w4_2026loop1 from "../assets/weekly-recaps/2026-week-4-loop-1.webp";
import w4_2026loop2 from "../assets/weekly-recaps/2026-week-4-loop-2.webp";
import w4_2026loop3 from "../assets/weekly-recaps/2026-week-4-loop-3.webp";
import w4_2026loop4 from "../assets/weekly-recaps/2026-week-4-loop-4.webp";
import w4_2026loop5 from "../assets/weekly-recaps/2026-week-4-loop-5.webp";
import w4_2026loop6 from "../assets/weekly-recaps/2026-week-4-loop-6.webp";
import w4_2026loop7 from "../assets/weekly-recaps/2026-week-4-loop-7.webp";
import w4_2026loop8 from "../assets/weekly-recaps/2026-week-4-loop-8.webp";

// 🗓 2026 WEEK 6 MEDIA
import w6_2026loop1 from "../assets/weekly-recaps/2026-week-6-loop-1.webp";
import w6_2026loop2 from "../assets/weekly-recaps/2026-week-6-loop-2.webp";
import w6_2026loop3 from "../assets/weekly-recaps/2026-week-6-loop-3.webp";
import w6_2026loop4 from "../assets/weekly-recaps/2026-week-6-loop-4.webp";
import w6_2026loop5 from "../assets/weekly-recaps/2026-week-6-loop-5.webp";
import w6_2026loop6 from "../assets/weekly-recaps/2026-week-6-loop-6.webp";
import w6_2026loop7 from "../assets/weekly-recaps/2026-week-6-loop-7.webp";
import w8_2026loop1 from "../assets/weekly-recaps/2026-week-8-loop-1.webp";
import w8_2026loop2 from "../assets/weekly-recaps/2026-week-8-loop-2.webp";
import w8_2026loop3 from "../assets/weekly-recaps/2026-week-8-loop-3.webp";
import w8_2026loop4 from "../assets/weekly-recaps/2026-week-8-loop-4.webp";
import w8_2026loop5 from "../assets/weekly-recaps/2026-week-8-loop-5.webp";
import w8_2026loop6 from "../assets/weekly-recaps/2026-week-8-loop-6.webp";
import w8_2026loop7 from "../assets/weekly-recaps/2026-week-8-loop-7.webp";
import w8_2026loop8 from "../assets/weekly-recaps/2026-week-8-loop-8.webp";
import w9_2026loop1 from "../assets/weekly-recaps/2026-week-9-loop-1.webp";
import w9_2026loop2 from "../assets/weekly-recaps/2026-week-9-loop-2.webp";
import w9_2026loop3 from "../assets/weekly-recaps/2026-week-9-loop-3.webp";
import w9_2026loop4 from "../assets/weekly-recaps/2026-week-9-loop-4.webp";
import w9_2026loop5 from "../assets/weekly-recaps/2026-week-9-loop-5.webp";
import w9_2026loop6 from "../assets/weekly-recaps/2026-week-9-loop-6.webp";
import w9_2026loop7 from "../assets/weekly-recaps/2026-week-9-loop-7.webp";
import w10_2026loop1 from "../assets/weekly-recaps/2026-week-10-loop-1.webp";
import w10_2026loop2 from "../assets/weekly-recaps/2026-week-10-loop-2.webp";
import w10_2026loop3 from "../assets/weekly-recaps/2026-week-10-loop-3.webp";
import w10_2026loop4 from "../assets/weekly-recaps/2026-week-10-loop-4.webp";
import w10_2026loop5 from "../assets/weekly-recaps/2026-week-10-loop-5.webp";
import w10_2026loop6 from "../assets/weekly-recaps/2026-week-10-loop-6.webp";
import w10_2026loop7 from "../assets/weekly-recaps/2026-week-10-loop-7.webp";
import w10_2026loop8 from "../assets/weekly-recaps/2026-week-10-loop-8.webp";
import w11_2026loop1 from "../assets/weekly-recaps/2026-week-11-loop-1.webp";
import w11_2026loop2 from "../assets/weekly-recaps/2026-week-11-loop-2.webp";
import w11_2026loop3 from "../assets/weekly-recaps/2026-week-11-loop-3.webp";
import w11_2026loop4 from "../assets/weekly-recaps/2026-week-11-loop-4.webp";
import w11_2026loop5 from "../assets/weekly-recaps/2026-week-11-loop-5.webp";
import w11_2026loop6 from "../assets/weekly-recaps/2026-week-11-loop-6.webp";
import w11_2026loop7 from "../assets/weekly-recaps/2026-week-11-loop-7.webp";
import w11_2026loop8 from "../assets/weekly-recaps/2026-week-11-loop-8.webp";
import w11_2026loop9 from "../assets/weekly-recaps/2026-week-11-loop-9.webp";
import w11_2026loop10 from "../assets/weekly-recaps/2026-week-11-loop-10.webp";
import w11_2026loop11 from "../assets/weekly-recaps/2026-week-11-loop-11.webp";
import w11_2026loop12 from "../assets/weekly-recaps/2026-week-11-loop-12.webp";
import w11_2026loop13 from "../assets/weekly-recaps/2026-week-11-loop-13.webp";
import w11_2026loop14 from "../assets/weekly-recaps/2026-week-11-loop-14.webp";
import w11_2026loop15 from "../assets/weekly-recaps/2026-week-11-loop-15.webp";
import w11_2026loop16 from "../assets/weekly-recaps/2026-week-11-loop-16.webp";
import w12_2026loop1 from "../assets/weekly-recaps/2026-week-12-loop-1.webp";
import w12_2026loop2 from "../assets/weekly-recaps/2026-week-12-loop-2.webp";
import w12_2026loop3 from "../assets/weekly-recaps/2026-week-12-loop-3.webp";
import w12_2026loop4 from "../assets/weekly-recaps/2026-week-12-loop-4.webp";
import w12_2026loop5 from "../assets/weekly-recaps/2026-week-12-loop-5.webp";
import w12_2026loop6 from "../assets/weekly-recaps/2026-week-12-loop-6.webp";
import w12_2026loop7 from "../assets/weekly-recaps/2026-week-12-loop-7.webp";
import w12_2026loop8 from "../assets/weekly-recaps/2026-week-12-loop-8.webp";
import w12_2026loop9 from "../assets/weekly-recaps/2026-week-12-loop-9.webp";
import w12_2026loop10 from "../assets/weekly-recaps/2026-week-12-loop-10.webp";
import w12_2026loop11 from "../assets/weekly-recaps/2026-week-12-loop-11.webp";
import w12_2026loop12 from "../assets/weekly-recaps/2026-week-12-loop-12.webp";
import tutuIcon from "../assets/weekly-recaps/tutu-icon.png"; // rainbow tutu cropped from week-14-tutu.png
import w12_2026loop13 from "../assets/weekly-recaps/2026-week-12-loop-13.webp";
import w12_2026loop14 from "../assets/weekly-recaps/2026-week-12-loop-14.webp";
import w12_2026loop15 from "../assets/weekly-recaps/2026-week-12-loop-15.webp";
import w13_2026loop1 from "../assets/weekly-recaps/2026-week-13-loop-1.webp";
import w13_2026loop2 from "../assets/weekly-recaps/2026-week-13-loop-2.webp";
import w13_2026loop3 from "../assets/weekly-recaps/2026-week-13-loop-3.webp";
import w13_2026loop4 from "../assets/weekly-recaps/2026-week-13-loop-4.webp";
import w13_2026loop5 from "../assets/weekly-recaps/2026-week-13-loop-5.webp";
import w13_2026loop6 from "../assets/weekly-recaps/2026-week-13-loop-6.webp";
import w13_2026loop7 from "../assets/weekly-recaps/2026-week-13-loop-7.webp";
import w13_2026loop8 from "../assets/weekly-recaps/2026-week-13-loop-8.webp";
import w13_2026loop9 from "../assets/weekly-recaps/2026-week-13-loop-9.webp";
import w13_2026loop10 from "../assets/weekly-recaps/2026-week-13-loop-10.webp";
import w13_2026loop11 from "../assets/weekly-recaps/2026-week-13-loop-11.webp";
import w13_2026loop12 from "../assets/weekly-recaps/2026-week-13-loop-12.webp";
import w13_2026loop13 from "../assets/weekly-recaps/2026-week-13-loop-13.webp";
import w13_2026loop14 from "../assets/weekly-recaps/2026-week-13-loop-14.webp";
import w14_2026loop1 from "../assets/weekly-recaps/2026-week-14-loop-1.webp";
import w14_2026loop2 from "../assets/weekly-recaps/2026-week-14-loop-2.webp";
import w14_2026loop3 from "../assets/weekly-recaps/2026-week-14-loop-3.webp";
import w14_2026loop4 from "../assets/weekly-recaps/2026-week-14-loop-4.webp";
import w14_2026loop5 from "../assets/weekly-recaps/2026-week-14-loop-5.webp";
import w14_2026loop6 from "../assets/weekly-recaps/2026-week-14-loop-6.webp";



function formatTime(secs) {
  if (!Number.isFinite(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function AudioPlayer({ src, label = "Voiceover" }) {
  const audioRef = React.useRef(null);
  const [dur, setDur] = React.useState(0);
  const [cur, setCur] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  const onLoaded = () => setDur(audioRef.current?.duration ?? 0);
  const onTime = () => setCur(audioRef.current?.currentTime ?? 0);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const seek = (time) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(dur, time));
  };

  const skip = (delta) => seek((audioRef.current?.currentTime ?? 0) + delta);

  const onScrub = (e) => seek(Number(e.target.value));

  return (
    <div className="voiceover-bar">
      <h3>🎧 {label}</h3>
      <audio
        ref={audioRef}
        src={src}
        preload="auto"
        onLoadedMetadata={onLoaded}
        onTimeUpdate={onTime}
        onEnded={() => setPlaying(false)}
      />
      <div style={{ display: "grid", gap: 8, justifyItems: "center" }}>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="voiceover-btn" onClick={() => skip(-15)}>⏪ 15s</button>
          <button className="voiceover-btn" onClick={toggle}>{playing ? "⏸️ Pause" : "▶️ Play"}</button>
          <button className="voiceover-btn" onClick={() => skip(15)}>15s ⏩</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "48px 1fr 48px", gap: 8, alignItems: "center", width: "min(720px, 90vw)" }}>
          <span style={{ textAlign: "right" }}>{formatTime(cur)}</span>
          <input
            type="range"
            min={0}
            max={dur || 0}
            step="0.1"
            value={cur}
            onChange={onScrub}
            style={{ width: "100%" }}
          />
          <span>{formatTime(dur)}</span>
        </div>
      </div>
    </div>
  );
}


// 🔁 Universal glowing arrow + number component
const Arrow = ({ dir, change }) => {
  const isUp = dir === "up";
  const colorClass = isUp ? "arrow-up" : "arrow-down";
  const sign = isUp ? "+" : "−";
  return (
    <span className={colorClass}>
      {isUp ? "⬆︎" : "⬇︎"} {sign}
      {change}
    </span>
  );
};




const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]; // add more years later
const WEEKS = Array.from({ length: 16 }, (_, i) => i + 1); // 1..16

// small helper to keep GIFs centered and not huge
const Gif = ({ src, alt }) => (
  <div style={{ display: "flex", justifyContent: "center", margin: "1.25rem 0" }}>
    <img
      src={src}
      alt={alt || ""}
      style={{
        width: "100%",
        maxWidth: "680px", // keeps them from being enormous
        height: "auto",
        borderRadius: "10px",
      }}
      loading="lazy"
    />
  </div>
);



// 👇 Add Step 2 here
const GifPlaceholder = ({ label }) => (
  <div style={{ display: "flex", justifyContent: "center", margin: "1.25rem 0" }}>
    <div
      style={{
        width: "100%",
        maxWidth: "680px",
        height: "260px",
        border: "2px dashed #888",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontStyle: "italic",
        color: "#888",
      }}
    >
      GIF Placeholder — {label}
    </div>
  </div>
);



function YearButtons({ activeYear, onPick }) {
  return (
    <div className="recap-year-grid">
      {YEARS.map((y) => (
        <button
          key={y}
          onClick={() => onPick(String(y))}
          className={`recap-year-btn ${String(y) === String(activeYear) ? "active" : ""}`}
          aria-pressed={String(y) === String(activeYear)}
        >
          {y}
        </button>
      ))}
    </div>
  );
}

function WeekButtons({ year, activeWeek, onPickWeek }) {
  return (
    <div className="recap-year-grid" style={{ marginTop: "1rem" }}>
      {WEEKS.map((w) => (
        <button
          key={w}
          onClick={() => onPickWeek(year, w)}
          className={`recap-year-btn ${String(w) === String(activeWeek) ? "active" : ""}`}
          aria-pressed={String(w) === String(activeWeek)}
        >
          {w}
        </button>
      ))}

      {/* Week 17 -> champions matchup recap for the year */}
      <button
        onClick={() => onPickWeek(year, 17)}
        className="recap-year-btn"
        aria-label={`Go to ${year} championship recap`}
        title="Championship Recap"
      >
        17
      </button>
    </div>
  );
}

function PrevNextNav({ year, week, onPickWeek }) {
  const w = Number(week);
  if (!w || w < 1) return null;

  return (
    <div
      style={{
        marginTop: "2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Prev */}
      {w > 1 ? (
        <button
          onClick={() => onPickWeek(year, w - 1)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <img
            src={middleFingerBtn}
            alt="Previous Week"
            style={{ width: "60px", transform: "rotate(180deg)" }}
          />
        </button>
      ) : (
        <div />
      )}

      {/* Next / Champ */}
      {w < 16 ? (
        <button
          onClick={() => onPickWeek(year, w + 1)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <img src={middleFingerBtn} alt="Next Week" style={{ width: "60px" }} />
        </button>
      ) : (
        <button
          onClick={() => onPickWeek(year, 17)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <img src={middleFingerBtn} alt="Go to Championship Recap" style={{ width: "60px" }} />
        </button>
      )}
    </div>
  );
}

/** ---- 2025 WEEK 1 CONTENT ---- */
function Recap2025Week1() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h3>Week 1 — <strong>Suck/Spit Edition</strong></h3>

      <Gif src={w1gif1} alt="Week 1 opener" />

      <p>
        This is how the 2025 NFL season started Thursday night, grown men spitting on each other.
        I know a few of you are into that kind of thing.
      </p>

      <p>
        One quick reminder, we do have an IR spot so if you have a player on IR you can move him into that spot
        so he doesn’t take up any bench space.
      </p>

      <p>
        Well that was kind of a messed up week, most of us did not do very well with the exception of{" "}
        <strong>Fischer</strong> and <strong>Mark</strong>. Lots of “star” players disappointed for us but hey it
        is week 1, who gives AF? Well, I kind of give AF.
      </p>

      <Gif src={w1gif2} alt="Week 1 loop 2" />

      <p>
        And just remember guys, I talk a lot of shit about your teams, take it with a grain of salt, just know that
        deep down when I am writing this stuff I believe and mean every word of it.
      </p>

      <Gif src={w1gif11} alt="Week 1 loop 11" />

      <p>
        <strong>High score of the week:</strong> <strong>Fischer</strong> over <strong>Mark</strong>.
        Turns out he might have been right about his draft. And in perfect Laser Sharks kick-in-the-nuts fashion
        he beat Mark who had the 2nd highest score of the week. Fischer goes 2-0 and Mark is 1-1.
        Fischer got a good game out of Purdy but it remains to be seen if he plays week 2 or not, good thing
        he has 2 backup QB’s. Derrick Henry had a monster game and looks like he has at least one more good
        season in him. Even his bench tore it up. Mark’s team was all over the place—solid production from
        Lamar, CMC and Zay Flowers but he only got 6.5 pts total from his two starting WRs
        (AJ Brown and McLaurin). His bench was terrible. Nothing sucky about this matchup, or spitty.
      </p>

      <Gif src={w1gif3} alt="Billy Mays??" />

      <p><em>That’s Billy Mays, not sure why he popped into my head…</em></p>

      <p>
        <strong>3rd highest score:</strong> <strong>Brother Debo</strong> (127) over <strong>Mish</strong> (102).
        I had 4 players going Monday night and needed each of them to get over 20 pts to catch up to Debo but
        3 of them were Bears so that did…not…happen. Debo had a similar experience to Mark with some really
        great performances and some pretty terrible ones. Mahomes was actually pretty decent, Garrett Wilson
        is doing just fine with his new QB and Breece Hall is looking pretty damn good. Some of his early picks
        didn’t pan out very well, particularly Amon-Ra and Omarion Hampton but that will probably improve during
        the year. Neither one of us had any injuries so yay us. I’ll claim all the suck on this matchup.
      </p>

      <Gif src={w1gif4} alt="Week 1 loop 4" />

      <p>
        <strong>4th highest score:</strong> <strong>DD</strong> (125) over <strong>JD</strong> (106) — bittersweet.
        Kittle got hurt during the game and is expected to miss a few weeks. Buuuut he has Tyler Warren on the bench
        so basically screw you DD, I mean congrats, well done. DD had a pretty balanced lineup with really only
        Bo Nix and Tank Bigsby disappointing. JD also had a TE injury with Brock Bowers (day-to-day; could miss Week 2).
        He does not have a backup TE like DD so he’s going to have to hit the WW I think. His team really did pretty well
        with the exception of Dak and Chase only giving him 12 pts total — that probably won’t be an every week thing
        so JD should suck less next week.
      </p>

      <Gif src={w1gif5} alt="Week 1 loop 5" />

      <p>
        <strong>5th highest score:</strong> <strong>Marcello</strong> (124) over <strong>Shaw-Balls</strong> (94).
        Marcello had a great week; the only sore spot was his WR1 Xavier Worthy giving him a goose egg and potentially
        missing some time going forward (currently day-to-day). He started 4 RBs this week and they all scored over
        13 points. Shaw had a rough week with Jayden Daniels being his best player with 22 points. He had 5 players
        that scored under 10 pts though. He barely missed the lowest score of the week by outscoring Gus by 0.1 pts -
        that’s sucky spitty fo sho.
      </p>

      <Gif src={w1gif6} alt="Week 1 loop 6" />

      <p>
        <strong>6th highest score:</strong> <strong>Champ Scham-balls</strong> (119.36) over <strong>McCool</strong> (118.38).
        Champ’s team actually sucked pretty bad but he got 44 pts from Josh Allen while five other players scored under 10.
        His TE Engram got hurt late and only had 5 pts by then. Bench looks a little shaky. Scham got lucky this week I think.
        McCool’s team was pretty balanced and most of his players did well — including the 3 QBs on his bench.
        Jennings got hurt but initial reports seem positive. Sucky sucky, spit spit.
      </p>

      <Gif src={w1gif7} alt="Week 1 loop 7" />

      <p>
        <strong>Barely worth mentioning matchup:</strong> <strong>Matt</strong> over <strong>Gus</strong>.
        Matt sucked less and has a kicker on IR now. Gus sucked the most and had the lowest total of the week.
        Matt’s bench did not suck; Gus’s bench did suck.
      </p>

      <Gif src={w1gif8} alt="Week 1 loop 8" />

      <p>
        Ok that’s it for week 1 folks. Don’t worry if your team sucked this week, I have no doubt it will continue to suck.
      </p>

      <p style={{ marginBottom: "0.5rem" }}>— <strong>Mish Out!</strong></p>

      <Gif src={w1gif9} alt="Week 1 loop 9" />
      <Gif src={w1gif10} alt="Week 1 loop 10" />
    </article>
  );
}
/** ---- 2025 WEEK 2 CONTENT ---- */

function Recap2025Week2() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 2 — Laser Sharks Starting to Get Worried Edition</h2>

      <p>
        So far about half of you are feeling pretty damn good right now about your
        teams and the other half of us feel like dog shit. Let’s get into it.
      </p>

      <Gif src={w2gif1} alt="Week 2 loop 1" />

      <p>
        <strong>High score of the week</strong> goes to <strong>Marcello</strong> with a 151-127
        <strong>(5th highest score)</strong> win over <strong>DD</strong>.{" "}
        <strong>Marcello</strong> is one of two undefeated teams at 4-0 and{" "}
        <strong>DD</strong> is 3-1. . <strong>Marcello's</strong> worst player of the week was James Conner
        with 12 pts — no one on his team went off, just a solid balanced week and
        no injuries. <strong>DD</strong> did not have the same luck and for the
        2nd week in a row one of his players got injured, this time it was RB
        Aaron Jones. Might be time to start getting worried.
      </p>

      <Gif src={w2gif2} alt="Week 2 loop 2" />

      <p>
        <strong>The 2nd highest score</strong> goes to rookie <strong>Fischer</strong> with a 146-109
        win over <strong>Shaw</strong>-Balls. <strong>Fischer</strong> is also
        undefeated at 4-0 and <strong>Shaw</strong> sits 12th at 0-4. At one point{" "}
        <strong>Fischer</strong> was projected to be the high score but he got a
        disappointing Monday night from Shultz and only 2 pts from Derrick Henry.
        Everyone try to feel bad for him. <strong>Shaw</strong> got 39 pts from
        Nabers but Jayden Daniels got hurt and Austin Ekeler landed on IR, leaving
        him with RJ Harvey and Skattebo as his only viable RBs. Ouch.
      </p>

      <Gif src={w2gif3} alt="Week 2 loop 3" />

      <p>
        <strong>The 3rd highest score</strong> goes to <strong>Mark</strong> who is off to a great
        start and beat your <strong>Mish</strong> 141-102. <strong>Mark</strong> is
        3-1 and <strong>Mish</strong> is barely above <strong>Shaw</strong> at
        0-4 and 11th. So far the early CMC pick is paying off for{" "}
        <strong>Mark</strong> and he has avoided injury so far. If he can get some
        AJ Brown production going soon this team will keep winning.{" "}
        <strong>Mish's</strong> Bears didn’t do terribly but some dumb lineup
        choices left points on the bench. Still though — he sucks.
      </p>

      <Gif src={w2gif4} alt="Week 2 loop 4" />

      <p>
        <strong>The 4th highest score</strong> goes to <strong>Matt</strong> with a nice bounce-back
        win over <strong>JD</strong>, 131-115. <strong>Matt</strong> is 3-1 and{" "}
        <strong>JD</strong> is in the basement with us at 0-4. This win is
        bittersweet for <strong>Matt</strong> — Jayden Reed fractured his collarbone
        (6-8 weeks) and Justin Fields is in concussion protocol. Luckily{" "}
        <strong>Matt</strong> has Goff (45 pts on bench!) and WR depth so he should
        be fine. <strong>JD</strong> had Jamar Chase go off for 38 pts and still
        missed top 6. He started 3 RBs that gave him 8.7 pts total, while his
        3 bench RBs had 19.8 pts total. Yeah… he should be worried too.
      </p>

      <Gif src={w2gif5} alt="Week 2 loop 5" />

      <p>
        <strong>The 5th highest score</strong> goes to <strong>Debo</strong> with a 125-112 win over{" "}
        <strong>Champ-Balls</strong>. <strong>Debo</strong> stays undefeated in 3rd
        and <strong>Champ-Balls</strong> loses that status, falling to 7th.{" "}
        <strong>Debo</strong>’s team was solid thanks to Amon-Ra and his 40 pts.
        Only 9.3 pts from starting RBs but Dobbins in the FLEX bailed him out with
        16. <strong>Champ-Balls</strong> looked a lot like Week 1 except Josh Allen
        only scored 12 pts instead of 44. Both squads might be a little worried.
      </p>

      <Gif src={w2gif6} alt="Week 2 loop 6" />

      <p>
        <strong>Barely-worth-mentioning matchup</strong> of the week was between{" "}
        <strong>Gus</strong> and <strong>McCool</strong> —{" "}
        <strong>Gus's</strong> 2nd straight appearance in this segment.{" "}
        <strong>Gus</strong> pulled off the 119-94 win but neither of them cracked the top 6.{" "}
        <strong>Gus</strong> is now 1-3 and <strong>McCool</strong> is still in
        the basement with us at 0-4. Yeah — they’re worried.
      </p>

      <Gif src={w2gif7} alt="Week 2 loop 7" />


<p>
  Ok that’s it for week 2 folks. I’ll try to keep these going despite the
  personal anguish of looking at my team. Don't forget to hit those comments to tell me
  how terrible my team is.
</p>

<p className="signoff">- <strong>Mish Out!</strong></p>

<Gif src={w2gif8} alt="Week 2 loop 8" />
<Gif src={w2gif10} alt="Week 2 loop 10" />

    </article>
  );
}
function Recap2025Week3() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 3 — Laser Sharks wait, what? edition</h2>

      <p>
        It seems my{" "}
        <a
          href="https://lasersharksfantasyfootball.netlify.app/matchup-recap/2025"
          target="_blank"
          rel="noopener noreferrer"
        >
          Season 10 prediction
        </a>{" "}
        has some merit. Hopefully <strong>Champ-balls</strong> hasn’t been shivved and <strong>McCool</strong>
        isn’t applying for a banana farmer license.
      </p>

      <Gif src={w3gif1} alt="Week 3 loop 1" />

      <p>
        <strong>High score of the week</strong> goes to <strong>Mark</strong>{" "}
        with a 154 to 143 (<strong>3rd highest score</strong>) win over{" "}
        <strong>Champ-balls</strong>. <strong>Mark</strong> is 3rd at 5-1 but he is only one
        point behind <strong>Fischer</strong> (6-0). <strong>Mark</strong> needed a big Monday night, he had
        Jackson and Montgomery and Ryan had Gibbs. Every one of those players
        cleaned it up but Montgomery getting 30 points was the difference maker
        for <strong>Mark</strong>. This was <strong>Champ-balls</strong> (3-3) best week by far and I have
        complete confidence that he maybe might possibly have an ok chance that
        he will or will not make the playoffs with this team, guaranteed.
      </p>

      <Gif src={w3gif2} alt="Week 3 loop 2" />

      <p>
        <strong>The 2rd highest score</strong> goes to <strong>Debo</strong>{" "}
        with a 146 to 136 (<strong>5th highest score</strong>) win over{" "}
        <strong>McCool</strong>. <strong>Debo</strong> is still undefeated and
        moved up to 2nd. He does not have much of a point advantage over any one.
        One bad week and he would drop a few spots pretty quick but still a
        solid start to the season. He needed 10pts from St Brown Monday night to
        get the win and he got 20. <strong>McCool</strong> had his best week by far as well and
        is no longer in the “no-win” basement, he now has one foot on the bottom
        step of the basement stairs. Hampton finally had a game and that will
        likely continue now that Najee is out. <strong>McCool</strong> has a decently unlikely
        but possible outside improbable but hopeful chance of turning this
        season around.
      </p>

      <Gif src={w3gif3} alt="Week 3 loop 3" />

      <p>
        <strong>The 4rd highest score</strong> goes to your <strong>Mish</strong>{" "}
        with a 138 to 102 win over <strong>Shaw-Balls</strong>. I also moved out
        of the “no-win” basement and I feel like maybe I have 2 feet on the
        bottom step of the basement stairs. I renamed my team to<strong>DA BEARS</strong> as I
        finally got the production out of them I was hoping to, 37pts from Caleb
        (hell ya) and 23pts from Moore and Swift (hell meh). They are amazing I
        can’t believe how lucky I was to draft them. I finally benched Andrews
        and he of course gets 27pts on the bench. <strong>Shaw-balls</strong> is in trouble
        though, he is still winless. Devonta Smith finally did something and
        rookie Skattebo emerged but everyone else was terrible. To make matters
        worse Evans tweaked his hamstring, hopefully he’ll get Daniels back for
        this week. <strong>Shaw-balls</strong> is really hoping for a miracle, his team has the
        outside potential to have great games individually any given week but
        not much of a chance for them to all have a great game all at the same
        time to give them any kind of reliable consistency and confidence that
        any given week all the pieces will line up to have a good week overall
        and that each week will be a scattering of solid performances and not
        solid performances and and and
      </p>

      <Gif src={w3gif4} alt="Week 3 loop 4" />

      <p>
        <strong>The 6th highest score</strong> goes to <strong>Fischer</strong>{" "}
        with a fortunate matchup and win over <strong>DD</strong> 125 to 81.{" "}
        <strong>Fischer</strong> is still undefeated and poisoning <strong>Debo’s</strong> wine during their
        Tuesday night Wine Wednesdays. His team came back to earth a little and
        his highest score was week 1. It didn’t help that he had to start Trevor
        Lawrence with Purdy being out. It worked out for him last week but only
        got 9 pts this week. But honestly, wtf am I even talking about, he still
        won his head to head matchup, he still got a top 6 score, he is still
        the league point leader. HIS DRAFT STILL SUCKED AND DID NOT DESERVE AN A
        FROM YAHOO, gaaaaawwwwwww! Shit that was weird. On to <strong>DD</strong> who is just
        getting donged by injuries. He already lost Kittle week 1, Aaron Jones
        week 2, and now Lamb week 3. Lamb said he will absolutely play week 4
        but the reports are saying he could miss 3-4 weeks. <strong>DD’s</strong> only hope is
        that Jeanty returns his draft capital some day, Aiyuk returns from PUP
        with a vengeance, one of his 3 QB’s find a way to score more than 20pts
        and his IR players get stem cell injections into their prostates.
      </p>

      <Gif src={w3gif5} alt="Week 3 loop 5" />

      <p>
        We have 2 barely worth mentioning matchups this week.
      </p>

      <p>
        The first not as bad but still bad <strong>Barely worth mentioning matchup</strong> was
        between <strong>Marcello</strong> and <strong>Matt</strong>.{" "}
        <strong>Marcello</strong> won and dropped from 2nd to 4th like a sack of
        hot potatoes tumbling down a hill of broken dreams and promises.
      </p>

      <Gif src={w3gif6} alt="Week 3 loop 6" />

      <p>
        The next but not really that bad but pretty bad <strong>Barely worth mentioning
          matchup of the week</strong> was between <strong>Gus</strong> and{" "}
        <strong>JD</strong>. <strong>Gus's</strong> 3rd week in this prominent
        category. <strong>Gus</strong> was just unshitty enough again to pull out the win by less
        than 1 point. <strong>Gus and JD’s</strong> hopes are a lot like that time that guy said
        a thing and then ate a sandwich and shit himself but was ok with it
        because he only got a little bit of shit on his shoes.
      </p>

      <Gif src={w3gif7} alt="Week 3 loop 7" />

      <p>
        Ok that’s it for week 3 folks. Can't wait for the bye weeks! Go Bears!!
      </p>

      <p className="signoff">- <strong>Mish Out!</strong></p>

      <Gif src={w3gif8} alt="Week 3 loop 8" />
      <Gif src={w3gif10} alt="Week 3 loop 10" />
      <p><strong>Well, some of you anyway</strong></p>
    </article>
  );
}
function Recap2025Week4() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 4 — Gen Z Trash Talk Edition</h2>

      <p>
        <strong>Mish</strong> low-key sold this week and hit me like,
        “bro, no cap I’m cooked 🥱—can you run the recap?” so here I am,
        taking the aux and turning this league into content. buckle up.
      </p>
      <p>
        we’re ranking these by pure vibes a.k.a. <strong>top score to lowest</strong>
        because numbers don’t lie, they just expose. top 6 get the bonus dub ✅,
        bottom 6 get the walk of shame ❌. feelings will be hurt; screenshots will be saved.
      </p>
      <p>
        expect extra emojis, spicy roasts, and plenty of salt for the losers.
        if your squad caught an L, take it up with your waiver wire, not me.
      </p>

      <Gif src={w4gif1} alt="Week 4 intro gif" />

      {/* Fischer vs Matty Ice */}
      <h3>🎲 <strong>Fischer</strong> (182.96) vs <strong>Matty Ice</strong> (114.72) 🧊</h3>
      <p>
        <strong>Fischer</strong> went full nuclear ☢️ dropping 182.9 like it was casual cardio.
        Puka Nacua 🐐 posted a 37 bomb while James Cook 🍳 served a hot plate with 23.5.
        Even Purdy’s 2 picks couldn’t kill the vibe.
        <strong>Matty Ice</strong>? ❄️ Bro had Jared Goff as his only green flag 🚦 and then
        just vibes-checked the rest of his team. Saquon looked like he was running in Crocs 👟,
        and Fields dropping 30+ on the bench is pain with a capital P.
        💀 Verdict: <strong>Fischer</strong> streamed this on Twitch with a “get rekt kid” overlay.
      </p>
      <Gif src={w4gif2} alt="Week 4 Fischer vs Matty Ice" />

      {/* Debo vs Mark */}
      <h3>🍻 <strong>Debo</strong> (169.70) vs <strong>Mark</strong> (98.28) 🤦‍♂️</h3>
      <p>
        <strong>Debo</strong> had the Mahomes 🏈 + Amon-Ra 🌞 + Breece Hall 🚀 stack and it was
        straight violence. Omarion Hampton tossed in 128 yards like it was nothing.
        <strong>Mark</strong>? 😬 Lamar + CMC couldn’t even save this mess. David Montgomery
        dropped a 1.2 🫠 and his bench Stafford’s 34 was just sitting there eating popcorn 🍿.
        🤣 Verdict: <strong>Debo</strong> didn’t win, he gave <strong>Mark</strong> a tutorial mode experience.
      </p>
      <Gif src={w4gif3} alt="Week 4 Debo vs Mark" />

      {/* Marcello vs Gus (Week 4) */}
      <h3>🔥🐍 <strong>Marcello</strong> (149.00) vs <strong>Gus</strong> (134.12) 🚔🍗</h3>
      <p>
        Broooo, this matchup was straight TikTok drama energy. <strong>Marcello</strong> pulled up
        with the ✨duo of doom✨ — <strong>Josh Jacobs</strong> (31.7) & <strong>Bijan Robinson</strong> (29.1)
        — and just spammed “hold this L” all over <strong>Gus</strong>’s feed. Add in
        <strong> Trey McBride</strong> looking like he’s running his own influencer campaign (12.2)
        and <strong>Kyler Murray</strong> serving steady QB vibes, and boom, another undefeated flex.
      </p>


      <p>
        Meanwhile, <strong>Gus</strong> was out here fighting like it’s the comments section at 3AM.
        <strong>George Pickens</strong> went nuclear with 34.4 🔥 and <strong>C.J. Stroud</strong>
        dropped a clean 22.4, but the rest of the squad ghosted harder than your hinge match.
        <strong>Nick Chubb</strong> and <strong>Sam LaPorta</strong> brought vibes so mid it felt like
        filler content. Respectable 134 points, but no cap — against <strong>Marcello</strong>’s
        demon mode, that’s just a sad react only 💀📉.
      </p>

      <Gif src={w4gif4} alt="Week 4 Marcello vs Gus" />

      {/* Mish vs DD */}
      <h3>🦍 <strong>Mish</strong> (116.48) vs <strong>DD</strong> (141.32) 🦑</h3>
      <p>
        <strong>Mish</strong> finally got JJettas ✈️ to pop with 23.6, but Caleb Williams
        was running for his life 📦 and Kenneth Walker hit the injury tent 🚑.
        <strong>DD</strong> just chilled 😎 until Ashton Jeanty dropped a 35-piece 🍗 and
        Tyler Warren added 18. That was wraps.
        📉 Verdict: <strong>Mish</strong> falls to 2-6 🥲, <strong>DD</strong> climbs back to 5-3 with a smug grin 😏.
      </p>
      <Gif src={w4gif5} alt="Week 4 Mish vs DD" />

      {/* Balls Bowl */}
      <h3>🏈 <strong>Champ-Balls</strong> (124.26) vs <strong>Shaw-Balls</strong> (104.30) ⚾</h3>
      <p>
        Josh Allen 🪄 cooked for 29.8 and Gibbs remembered how to football 🏃‍♂️.
        That’s literally all <strong>Champ-Balls</strong> needed.
        <strong>Shaw-Balls</strong>? He started Jake Browning 🤯 for 5.4 while Penix dropped
        24.7 on the bench. Drake London tried to carry 🦸 but the rest was mid 😐.
        🫤 Verdict: <strong>Champ-Balls</strong> wins the Balls Bowl. Honestly this was like
        watching slap fights at Chuck E. Cheese 🐭.
      </p>
      <Gif src={w4gif6} alt="Week 4 Champ-Balls vs Shaw-Balls" />

      {/* McCool vs JD */}
      <h3>🤡 <strong>McCool</strong> (138.90) vs <strong>Pound It Noggin</strong> (90.38) 💀</h3>
      <p>
        <strong>McCool</strong> came alive 🔥 with Bucky Irving cooking defenders for 27.5
        and Hurts + Marvin Harrison Jr. carrying the vibes 💪.
        <strong>JD</strong>? Bro is now Pound It 0-8 🚫. Daniel Jones put up garbage stats 🗑️
        and Keenan Allen ghosted like it was Halloween 🎃. Dak Prescott’s 37.9 on the bench
        is comedy-tier clownery 🤡.
        ☠️ Verdict: <strong>McCool</strong> dubs, <strong>JD</strong> turns into the meme team of the league.
      </p>
      <Gif src={w4gif7} alt="Week 4 McCool vs JD" />

      <p className="signoff">- <strong>Your AI Overlord Out!</strong></p>
      <Gif src={w4gif8} alt="Week 4 closing gif 1" />
      <Gif src={w4gif9} alt="Week 4 closing gif 2" />
    </article>
  );
}

function Recap2025Week5() {


  return (
    <article style={{ marginTop: "1.25rem" }}>
      <div className="recap-content">
        {/* Top audio CTA for Week 5 */}
        <div className="voiceover-bar">
          <h3>🎧 Week 5 Recap — Trump Voiceover</h3>
          <AudioPlayer src={week5VO} label="Week 5 Recap — Trump Voiceover" />
          
        </div>

        <h2>Week 5 Laser Sharks Bounce Edition</h2>

        <p>
          A few people bouncing around in the standings. Thanks ChatGPT, I used her again,
          we aren't fighting any more, she's nice.
        </p>

        {/* Standings Table */}
        <div className="standings-movement-table">
          <table>
            <thead>
              <tr>
                <th>Manager</th>
                <th>Week 4 Rank</th>
                <th>Week 5 Rank</th>
                <th>Movement</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong className="glow-green">Debo</strong></td><td>2</td><td>1</td><td><Arrow dir="up" change="1" /></td></tr>
              <tr><td><strong className="glow-green">Fischer</strong></td><td>1</td><td>2</td><td><Arrow dir="down" change="1" /></td></tr>
              <tr><td><strong className="glow-green">Mark</strong></td><td>4</td><td>3</td><td><Arrow dir="up" change="1" /></td></tr>
              <tr><td><strong className="glow-green">Marcello</strong></td><td>3</td><td>4</td><td><Arrow dir="down" change="1" /></td></tr>
              <tr><td><strong className="glow-green">Gus</strong></td><td>8</td><td>5</td><td><Arrow dir="up" change="3" /></td></tr>
              <tr><td><strong className="glow-green">Scham</strong></td><td>6</td><td>6</td><td>–</td></tr>
              <tr><td><strong className="glow-green">DD</strong></td><td>5</td><td>7</td><td><Arrow dir="down" change="2" /></td></tr>
              <tr><td><strong className="glow-green">McCool</strong></td><td>9</td><td>8</td><td><Arrow dir="up" change="1" /></td></tr>
              <tr><td><strong className="glow-green">Mish</strong></td><td>10</td><td>9</td><td><Arrow dir="up" change="1" /></td></tr>
              <tr><td><strong className="glow-green">Welsch</strong></td><td>7</td><td>10</td><td><Arrow dir="down" change="3" /></td></tr>
              <tr><td><strong className="glow-green">JD</strong></td><td>11</td><td>11</td><td>–</td></tr>
              <tr><td><strong className="glow-green">Shaw</strong></td><td>12</td><td>12</td><td>–</td></tr>
            </tbody>
          </table>
        </div>

        <div className="recap-gif"><img src={w5gif1} alt="Week 5 GIF 1" /></div>

        <p>
          I was going to do a stabbing edition due to Sanchez’s rage eruption over his Uber Eats but I thought this would be more fun.
          Should help you guys that are losing your focus on the season like me. <strong>All should be read in a Trump voice.</strong>
        </p>

        <div className="recap-gif"><img src={w5gif2} alt="Week 5 GIF 2" /></div>

        <h3>🦈 WEEK 5 — “MASSIVE WINS, TOTAL DISASTERS, EVERYBODY’S TALKING ABOUT IT”</h3>

        <h4>🥇 <strong className="glow-green">Gus</strong> (161.26-highest) def. <strong className="glow-green">Fischer</strong> (138.24)</h4>
        <p>
          Record: <strong className="glow-green">Gus</strong> 5–5 <Arrow dir="up" change="3" /> | <strong className="glow-green">Fischer</strong> 8–2 <Arrow dir="down" change="1" /><br />
          Absolutely tremendous performance by <strong className="glow-green">Gus</strong>. People are saying it’s one of the greatest fantasy weeks anyone’s ever seen, maybe in history.
          <strong className="glow-green">Fischer</strong>—nice guy, good numbers—but frankly, got destroyed. Total embarrassment.
          <strong className="glow-green">Gus</strong> is winning again, folks, and the league has never been so nervous.
        </p>

        <div className="recap-gif"><img src={w5gif3} alt="Week 5 GIF 3" /></div>

        <h4>🥈 <strong className="glow-green">JD</strong> (156.98- 2nd highest) def. <strong className="glow-green">Marcello</strong> (95.40)</h4>
        <p>
          Record: <strong className="glow-green">JD</strong> 2–8 | <strong className="glow-green">Marcello</strong> 7–3 <Arrow dir="down" change="1" /><br />
          <strong className="glow-green">JD</strong> was losing badly, many people said he couldn’t win. I never believed it.
          He came back—big comeback—absolutely crushed <strong className="glow-green">Marcello</strong>, who quite frankly looked terrible.
          Sleepy <strong className="glow-green">Marcello</strong> didn’t even show up. <strong className="glow-green">JD’s</strong> performance was beautiful, just beautiful.
        </p>

        <div className="recap-gif"><img src={w5gif4} alt="Week 5 GIF 4" /></div>

        <h4>🥉 <strong className="glow-green">Mish</strong> (156.74 3rd highest) def. <strong className="glow-green">Welsch</strong> (122.82)</h4>
        <p>
          Record: <strong className="glow-green">Mish</strong> 4–6 <Arrow dir="up" change="1" /> | <strong className="glow-green">Welsch</strong> 3–7 <Arrow dir="down" change="3" /><br />
          Biggie Pauls—he’s tough, he’s strong, he’s got that winning mentality. Tremendous victory.
          <strong className="glow-green">Welsch’s</strong> team? Not good. They call it a team, I call it a total disaster.
          Many people are saying it might be one of the worst-run rosters in league history. Sad!
        </p>

        <div className="recap-gif"><img src={w5gif5} alt="Week 5 GIF 5" /></div>

        <h4><strong className="glow-green">Mark</strong> (155.28 4th highest) def. <strong className="glow-green">McCool</strong> (148.30 5th highest)</h4>
        <p>
          Record: <strong className="glow-green">Mark</strong> 7–3 <Arrow dir="up" change="1" /> | <strong className="glow-green">McCool</strong> 4–6 <Arrow dir="down" change="1" /><br />
          <strong className="glow-green">Mark</strong>—fantastic guy, plays the game the right way. Very high IQ fantasy football.
          <strong className="glow-green">McCool</strong>, decent player, but he’s been losing so much, he’s probably tired of losing.
          Maybe he should change his name to “Not-So-Cool.” Everyone’s talking about it.
        </p>

        <div className="recap-gif"><img src={w5gif6} alt="Week 5 GIF 6" /></div>

        <h4><strong className="glow-green">Debo</strong> (143.82 6th highest) def. <strong className="glow-green">Shaw</strong> (109.64)</h4>
        <p>
          Record: <strong className="glow-green">Debo</strong> 10–0 <Arrow dir="up" change="1" /> | <strong className="glow-green">Shaw</strong> 0–10<br />
          <strong className="glow-green">Debo’s</strong> undefeated—just like I was in 2016, folks. He’s got the best team, maybe ever, and everyone knows it. Total domination.
          <strong className="glow-green">Shaw</strong>? Terrible season. Zero wins, zero leadership, zero clue. He’s the Jeb Bush of fantasy football—low energy!
        </p>

        <div className="recap-gif"><img src={w5gif7} alt="Week 5 GIF 7" /></div>

        <h4><strong>Barely Worth Mentioning Matchup of the Week</strong><br />
          <strong className="glow-green">Scham</strong> (111.72) def. <strong className="glow-green">DD</strong> (98.44) -2
        </h4>
        <p>
          Record: <strong className="glow-green">Scham</strong> 5–5 | <strong className="glow-green">DD</strong> 5–5 <Arrow dir="down" change="2" /><br />
          Pretty even matchup. Both middle of the pack—some say average, I say very average.
          <strong className="glow-green">Scham</strong> won because he knows how to close the deal.
          <strong className="glow-green">DD</strong> just couldn’t get it done—maybe he was too busy negotiating a golf cart lease.
        </p>

        <div className="recap-gif"><img src={w5gif8} alt="Week 5 GIF 8" /></div>
        <p>—<strong className="glow-green">Mish Out!</strong></p>

        <div className="recap-gif"><img src={w5gif9} alt="Week 5 GIF 9" /></div>
        <div className="recap-gif"><img src={w5gif10} alt="Week 5 GIF 10" /></div>

        <p>
          Here’s more GIFs, couldn’t fit them all above, seemed a shame to let them go to waste.
        </p>

        <div className="recap-gif"><img src={w5gif11} alt="Week 5 GIF 11" /></div>
        <div className="recap-gif"><img src={w5gif12} alt="Week 5 GIF 12" /></div>
        <div className="recap-gif"><img src={w5gif13} alt="Week 5 GIF 13" /></div>
        <div className="recap-gif"><img src={w5gif14} alt="Week 5 GIF 14" /></div>
        <div className="recap-gif"><img src={w5gif15} alt="Week 5 GIF 15" /></div>
        <div className="recap-gif"><img src={w5gif16} alt="Week 5 GIF 16" /></div>
      </div>
    </article>
  );
}
/** ---- 2025 WEEK 6 CONTENT ---- */
function Recap2025Week6() {

  return (
    <article style={{ marginTop: "1.25rem" }}>
      {/* Top audio CTA */}
      <div className="voiceover-bar">
  <h3>🎧 Week 6 Recap — Morgan Freeman Narration</h3>
  <AudioPlayer src={week6VO} label="Week 6 Recap — Morgan Freeman Narration" />

</div>


      {/* Intro (VERBATIM) */}
      <p>I remember Andy Dufresne.The quiet man who crawled through five hundred yards of the foulest fantasy football lineup you can imagine… and came out clean on the other side.</p>
      <p>Some seasons feel like that, don’t they?You start out buried under bad trades, broken players, and that familiar smell of despair.But then one Sunday… one lineup… and you feel that first drop of rain on your face.</p>
      <p>I’ve seen men rise in this league.I’ve seen them break, rebuild, and rise again.And this week… well, this week was Andy’s crawl all over again.</p>
      <p>The walls of the Laser Sharks league stood tall.Some men chipped away with steady hands.Others just sat in the dark, waiting for a miracle.But the ones who made it out… they didn’t just play.They escaped.</p>
      <p>So here we are — Week Six.Half the season gone.The legends still being written.And hope… that dangerous, beautiful thing… still crawling through the pipes.</p>

      <p><em>Let’s see how it all went down shall we?</em></p>

      {/* Marcello */}
      <h4><strong className="glow">Marcello (Slippery Jack)</strong> — 160.04</h4>
      <p>Marcello gets the top score with 160 points
He’d been down there in the dark for weeks, scraping at the walls. But this time, he broke through again with his 2nd top score of the season. One lineup, one perfect escape, and the man found daylight. One-hundred-sixty points of pure, clean freedom… you could almost hear the rain washing the season off his shoulders.</p>
      <p>He is now 9 and 3 on the season, up 2 spots from last week. He has been quietly hiding in the shadows of Debo and Fischer and he can see the light now, the sweet sweet light. </p>
      <Gif src={w6gif1} alt="Week 6 — Marcello" />

      {/* Shaw-Balls */}
      <h4><strong className="glow">Shaw-Balls (Kenny Powers)</strong> — 147.84</h4>
      <p>Shaw-Balls gets the 2nd highest score with 148 points.
They said he was finished, that all the talk was just noise. But every now and then, the loudest man in the yard earns his silence. He stormed the scoreboard like a riot and stopped just short of the top. You can lock a man’s mouth… but you can’t lock his swagger.</p>
      <p>He is now 2 and 10 getting his first wins of the season, he may still be in the basement but he is looking to climb the walls of freedom, right into the grips of a ball vice</p>
      <Gif src={w6gif2} alt="Week 6 — Shaw-Balls" />

      {/* JD */}
      <h4><strong className="glow">JD (Pound It Noggin)</strong> — 146.24</h4>
      <p>JD gets the 3rd highest score with 146 points.
The kid kept hammering at the wall. Weeks of near-misses, and now the light finally came through. One-hundred-forty-six points. When the gate opened, he didn’t sprint—he just walked, calm, like a man who always
knew this day would come.</p>
      <p>He is now 4 and 8 and moved up 2 spots to 9th, still garbage but even the garbage man needs hope. This is is 2nd week in a row in the top 6 and who knows, maybe he’s figured out the system.</p>
      <Gif src={w6gif3} alt="Week 6 — JD" />

      {/* DD */}
      <h4><strong className="glow">DD (Double D’s)</strong> — 129.16</h4>
      <p>DD gets the 4th highest score with 129 points.
Old Double D’s stumbled onto something rare this week—hope. Not the loud kind… just the sort that sits quiet and waits its turn. One-hundred-twenty-nine points worth of belief that the season ain’t over yet.</p>
      <p>He is now 7 and 5 moving up one spot to top half of Laser Sharks at #6.</p>
      <Gif src={w6gif4} alt="Week 6 — DD" />

      {/* Gus */}
      <h4><strong className="glow">Gus (Prison Panther)</strong> — 128.96</h4>
      <p>Gus gets the 5th highest score with 129 points.
The Panther roared again. A few bad weeks had left him in solitary, but Week Six let him stretch those claws. One-hundred-twenty-nine points of revenge. He’s not out yet… but you can smell freedom on the wind.</p>
      <p>He is now 7 and 5 holding steady at 5th place. Gus has improved the most thus far, starting the season in dead last but tasting the sweet sweet nectar of redemption.</p>
      <Gif src={w6gif5} alt="Week 6 — Gus" />

      {/* Mish */}
      <h4><strong className="glow">Mish (DA BEARS)</strong> — 108.68</h4>
      <p>Your warden Mish got the 6th highest score with 109 glorious points.
The Mish looked tired—tired of the noise, the injuries, the hope that hurts when it dies. One-hundred-nine glorious points and a spark that won’t quit. Some men keep digging because they don’t know how to stop. That’s Mish.</p>
      <p>He is now 5 and 7 and moved up one spot to 8th. He didn’t even care that he lost this week to Gus, for his plethora of Bears finally came through and got him the one win, partial victory is so so sweet, like freedom you didn’t ask for but came tightly wrapped in a bag that he shit out once he cleared security. </p>
      <Gif src={w6gif6} alt="Week 6 — Mish" />

      {/* Fischer */}
      <h4><strong className="glow">Fischer (Dice Roll Aaron)</strong> — 103.32</h4>
      <p>Fischer suffered his 4th loss in a row with the 7th highest score of one-hundred-three points.
The dice came up short this time. One-hundred-three. Not bad, not good… just stuck in the middle of the yard watching others climb. He’ll find his numbers again. He always does.</p>
      <p>His record is now 8 and 4 and dropped to 3rd place when he was the top dog just 2 short weeks ago.</p>
      <Gif src={w6gif7} alt="Week 6 — Fischer" />
     
      {/* Scham-Balls */}
      <h4><strong className="glow">Scham-Balls (Team Steiners)</strong> — 101.60</h4>
      <p>Scham-Balls got the 8th highest score with one-hundred-two points.
He tried. One-hundred-two of almost. You could see the light on his face for a moment… then the gate slammed shut. Some birds aren’t meant to be caged. He’ll fly—just not this week.</p>
      <p>His record is now 6 and 6 and dropped out of the top 6 (again) to 7th place.</p>
      <Gif src={w6gif8} alt="Week 6 — Scham-Balls" />

      {/* Welsch */}
      <h4><strong className="glow">Welsch (smakdown)</strong> — 98.94</h4>
  <p>Welsch  got the 9th highest score with our first sub 100 at ninety-nine points
Ninety-nine and the sound of rain on concrete. Every touchdown that wasn’t, every yard that fell short—he felt them all. There’s a certain quiet to defeat, and Welsch wore it like a coat.</p>
      <p>He is now 3 and 9 on the season and dropped one spot to 11th. He is the juicy juicy meat between the McCool—JD and Shaw sandwich.</p>
      <Gif src={w6gif9} alt="Week 6 — Welsch" />

      {/* Williams */}
      <h4><strong className="glow">Williams (unfollowbobo)</strong> — 97.54</h4>
      <p>Williams got the 10th highest score with ninety-eight pointsNinety-eight, and still working his way through the pipe. There’s a tunnel there—you can see it in his eyes. He’ll get out soon. He doesn’t like being a bitch and a plans on getting the BJ’s instead of giving them.</p>
      <p>He is now 7 and 5 and only dropped one spot to 4th place in Laser Sharks</p>
      <Gif src={w6gif10} alt="Week 6 — Williams" />
   
      {/* Debo */}
      <h4><strong className="glow">Debo (Happy Hour)</strong> — 96.78</h4>
      <p>Debo got the 2nd lowest score with  ninety-seven points. Ninety-seven and a laugh that echoes through the cell block. The scoreboard lies sometimes. He’s playing for pride now—and a little fear for anyone who draws him next.</p>
      <p>He loved pointing out his perfect record to the warden despite the wardens attempt to blemish his good name, but Debo’s hubris has been relegated to the loser column this week.
His record is still a solid 10 and 2 and he sits a top the Laser Shark standings at 1st place. </p>
      <Gif src={w6gif11} alt="Week 6 — Debo" />

      {/* McCool */}
      <h4><strong className="glow">McCool (Hingle McCringleberry)</strong> — 84.02</h4>
  <p>McCool  got the lowest score by a whole bunch with only eighty-four points.Eighty-four. Lowest of the week, but he took it like a man who’s seen worse. Every league needs somebody to carry the weight of last place. He’s our canary in the mine—and somehow, he still sings.</p>
      <p>His record is now 4 and 8 and he dropped two spots the 10th. </p>
      <Gif src={w6gif12} alt="Week 6 — McCool" />

      {/* Outro (VERBATIM) */}
      <p>I find myself thinking about this league… about the men who’ve fought, lost, and clawed their way through the weeks.I think about Andy Dufresne, standing in the rain, arms to the sky — and I wonder if maybe, in his heart, he knew something about fantasy football too.</p>
      <p>Because that’s what this game is, isn’t it?A long crawl through darkness, searching for that one clean Sunday on the other side.Some will make it out.Some will stay behind.But every one of us keeps digging.</p>
      <p>I guess I just miss the sound of Sunday.The quiet before the storm.The moment when you still believe that this… could be the week you break free.</p>
      <p>Maybe I’ll see my team climb that wall.Maybe I won’t.But I hope.</p>
      <p>I hope to make the playoffs.I hope the waiver gods have mercy.I hope I can make it across that border…to the land of trophies and bragging rights…where the sun never sets on the Laser Sharks.</p>
   <p>One thi ng seems to be abundantly certain, no one with the last name of Balls will be released from the depths of Laser Shark obscurity this year.</p>
      <p>And finally, in the immortal words of JD Ley, Eat a Dick</p>
      <p>Fuck fuck, fuckity fuck balls shit face doggy shit gonorrhea fucky fuck. Dammit, Mish made me say that.</p>
      <p><strong>— Mish….OUT!</strong></p>

      {/* Two extra GIFs after Mish OUT */}
      <Gif src={w6gif13} alt="Week 6 — Outro 1" />
      <Gif src={w6gif14} alt="Week 6 — Outro 2" />
    </article>
  );
}

/** ---- 2025 WEEK 7 CONTENT ---- */
function Recap2025Week7() {


  return (
    <article style={{ marginTop: "1.25rem" }}>
      {/* 🎧 Audio CTA */}
{/* 🎧 Audio CTA */}
<div className="voiceover-bar">
  <h3>🎧 Week 7 Recap — Al Michaels × John Madden Edition</h3>
  <AudioPlayer src={week7VO} label="Week 7 Recap — Al Michaels × John Madden Edition" />
</div>


      <h2>Week 7 — “Sunday Night Lights Edition”</h2>

      {/* 🔝 Movement Table (Week 4 → Week 7) */}
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 4 Rank</th>
              <th>Week 7 Rank</th>
              <th>Movement</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong className="glow-green">Marcello</strong></td><td>3</td><td>1</td><td><Arrow dir="up" change="2" /></td></tr>
            <tr><td><strong className="glow-green">Debo</strong></td><td>2</td><td>2</td><td>–</td></tr>
            <tr><td><strong className="glow-green">Mark</strong></td><td>4</td><td>3</td><td><Arrow dir="up" change="1" /></td></tr>
            <tr><td><strong className="glow-green">Fischer</strong></td><td>1</td><td>4</td><td><Arrow dir="down" change="3" /></td></tr>
            <tr><td><strong className="glow-green">Scham</strong></td><td>6</td><td>5</td><td><Arrow dir="up" change="1" /></td></tr>
            <tr><td><strong className="glow-green">DD</strong></td><td>5</td><td>6</td><td><Arrow dir="down" change="1" /></td></tr>
            <tr><td><strong className="glow-green">Gus</strong></td><td>8</td><td>7</td><td><Arrow dir="up" change="1" /></td></tr>
            <tr><td><strong className="glow-green">JD</strong></td><td>11</td><td>8</td><td><Arrow dir="up" change="3" /></td></tr>
            <tr><td><strong className="glow-green">McCool</strong></td><td>9</td><td>9</td><td>–</td></tr>
            <tr><td><strong className="glow-green">Mish</strong></td><td>10</td><td>10</td><td>–</td></tr>
            <tr><td><strong className="glow-green">Welsch</strong></td><td>7</td><td>11</td><td><Arrow dir="down" change="4" /></td></tr>
            <tr><td><strong className="glow-green">Shaw</strong></td><td>12</td><td>12</td><td>–</td></tr>
          </tbody>
        </table>
      </div>

      <Gif src={w7gif1} alt="Week 7 Opening GIF" />

      {/* 📣 VERBATIM NARRATION SCRIPT */}
      <div className="narration-block">
        <h3>🎙️ Laser Sharks Week 7 Recap — Al Michaels × John Madden Edition</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“Good evening, folks — Week 7 was the kind of fantasy Sunday that makes legends and breaks souls. Points everywhere, and a few managers wondering why they even drafted tight ends. Let’s start at the top.”</p>
 <Gif src={w7gif2} alt="Matchup 1" />
        <h3>1️⃣ Mark Williams (176) def. Don ‘Double D’s’ Debone (133) — Primetime Shootout</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“Mark Williams put up a league-best 176 — Matthew Stafford 37, Christian McCaffrey 40, A.J. Brown 29, and Jordan Addison 23. Even kicker Brandon Aubrey added 17. DD countered with Justin Herbert 39, CeeDee Lamb 23, and Tyler Warren 17, but Ashton Jeanty and Kenneth Gainwell combined for just 7. That sealed it.”</p>

        <p><strong>John Madden:</strong></p>
        <p>“Yeah Al, that’s like tryin’ to tackle a freight train with a pool noodle — boom! McCaffrey was cheatin’ on the controller. DD didn’t play bad; Mark just went supernova.”</p>

        <Gif src={w7gif3} alt="Matchup 2" />  

        <h3>2️⃣ JD Ley (175) def. Mish (97)</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“JD Ley exploded for 175. Dak Prescott 29, Ja’Marr Chase 39, Keenan Allen 30, D’Andre Swift 22, and Kyren Williams 26 — total domination. Mish’s Caleb Williams managed 6, Justin Jefferson 13, and DJ Moore 8 while leaving Lamar Jackson’s 44 on the bench. JD jumps three spots to #8.”</p>

        <p><strong>John Madden:</strong></p>
        <p>“JD’s team looked like a video game demo, Al — touchdown after touchdown — boom! Mish brought a knife to a shoot-out and forgot to charge it first.”</p>

      <Gif src={w7gif4} alt="Matchup 3" />

        <h3>3️⃣ Scham-Balls (159) def. Gus ‘Prison Panther’ Miller (98)</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“Scham-Balls kept rolling at 159 thanks to Jahmyr Gibbs 38, Davante Adams 27, Tee Higgins 22, and Chris Olave 27. Gus got 33 from Joe Flacco and 21 from Jaylen Warren, but Raheem Mostert’s 1 and Evan Engram’s 9 dragged him under.”</p>

        <p><strong>John Madden:</strong></p>
        <p>“Gibbs was run-nin’ like he owed somebody money — boom! That kid was electric. Gus’s team looked like they missed the bus to the stadium.”</p>

       <Gif src={w7gif5} alt="Matchup 4" />

        <h3>4️⃣ Shawn McCool (152) def. Shaw-Balls (122)</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“McCool tops Shaw-Balls 152 to 122 with Jalen Hurts 31, Jonathan Taylor 34, DeVonta Smith 34, and Travis Kelce 25. Cam Skattebo and Rhamondre Stevenson added 17 each. Shaw-Balls had Jayden Daniels 21 and Marvin Mims 16, but his top WRs Drake London and Marvin Harrison combined for under 20. Bench production was quiet — nobody over 13.”</p>

        <p><strong>John Madden:</strong></p>
        <p>“That’s power football with style, Al — Taylor and Hurts just kept hittin’ the hole — boom! Shaw-Balls needed somebody to step up and nobody answered the phone.”</p>

        <Gif src={w7gif6} alt="Matchup 5" />

        <h3>5️⃣ Marcello ‘Slippery Jack’ Pollidori (128) def. Fischer ‘Dice Roll Aaron’ (122)</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“Marcello hangs on 128 to 122 to take #1. Josh Jacobs 29, Trey McBride 29, Dalton Schultz 19, and Javonte Williams 21 did the heavy lifting. Fischer kept pace with Aaron Rodgers 33 and Rashee Rice 23, but Darren Waller’s goose egg and Travis Etienne’s 7 were too much to overcome.”</p>

        <p><strong>John Madden:</strong></p>
        <p>“That’s how you get the top spot, Al — win ugly, grind it out. Marcello’s team was all business. Fischer rolled the dice and pulled a zero — boom! Snake eyes at tight end ain’t gonna cut it.”</p>

       <Gif src={w7gif7} alt="Week 7 Outro GIF A" /> 

        <h3>6️⃣ Matt Welsch (110) def. Brian ‘Debo’ Debo (106) — Barely Worth Mentioning Matchup of The Week</h3>

        <p><strong>Al Michaels:</strong></p>
        <p>“Matt Welsch sneaks past Debo 110 to 106. Amon-Ra St. Brown 21, Michael Pittman 21, Tucker Kraft 17, and Evan McPherson’s leg for 17 made the difference. Debo had Patrick Mahomes 32 and Breece Hall 16, but his supporting cast stalled.”</p>

        <p><strong>John Madden:</strong></p>
        <p>“Two teams stuck in rush-hour traffic, Al — someone had to get home first. Welsch did just enough. Debo’s fine — but you can’t expect Mahomes to carry a piano up a hill every week.”</p>

     <Gif src={w7gif8} alt="Week 7 Outro GIF B" />

        <p><strong>John Madden:</strong></p>
        <p>“And there you have it — boom! Touchdowns, meltdowns, and just enough chaos to keep the Laser Sharks hungry. Next week it starts all over again... and that’s why we love this game.”</p>
      </div>

      <Gif src={w7gif9} alt="Week 7 Closing GIF 1" />
      
      <p style={{ marginBottom: "0.5rem" }}>— <strong>Mish Out!</strong></p>
      
      <Gif src={w7gif10} alt="Week 7 Closing GIF 2" />
      <Gif src={w7gif11} alt="Week 7 Closing GIF 3" />
    </article>
  );
}

/** ---- 2025 WEEK 8 CONTENT ---- */
function Recap2025Week8() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      {/* 🎧 Audio CTA (hook your Mediai mp3 later) */}
      <div className="voiceover-bar">
        <h3>🎧 Week 8 Recap — David Attenborough Narration</h3>
        <AudioPlayer src={week8VO} label="Week 8 Recap — David Attenborough Narration" />
      </div>

      <h2>🦈 Week 8 — Predator vs. Prey</h2>

      <p>The smell of blood drifted through the digital jungle.</p>
      <p>Across the plains of the Laser Sharks League, predators stirred, hungry for points, while the wounded and the unprepared huddled in quiet fear.</p>
      <p>Only the ruthless would eat.</p>
      <p>Only the hungry would survive.</p>

      <p>In Honor of National Tight End Week</p>
      {/* Gif 1 goes here */}
      <img src={week8loop1} alt="Week 8 Loop 1" className="recap-media" />

      <h3>📊 Movement Across the Food Chain (Week 7 → Week 8)</h3>

      {/* Table matching your style */}
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 7</th>
              <th>Week 8</th>
              <th>Movement</th>
            </tr>
          </thead>
<tbody>
  <tr><td><strong className="glow-green">Debo</strong></td><td>10–4</td><td>12–4</td><td><Arrow dir="up" change="1" /></td></tr>
  <tr><td><strong className="glow-green">Marcello</strong></td><td>11–3</td><td>11–5</td><td><Arrow dir="down" change="1" /></td></tr>
  <tr><td><strong className="glow-green">Fischer</strong></td><td>8–6</td><td>10–6</td><td><Arrow dir="up" change="1" /></td></tr>
  <tr><td><strong className="glow-green">Mark</strong></td><td>9–5</td><td>9–7</td><td><Arrow dir="down" change="1" /></td></tr>
  <tr><td><strong className="glow-green">Scham-Balls</strong></td><td>8–6</td><td>9–7</td><td>–</td></tr>
  <tr><td><strong className="glow-green">DD</strong></td><td>8–6</td><td>9–7</td><td>–</td></tr>
  <tr><td><strong className="glow-green">Gus</strong></td><td>7–7</td><td>8–8</td><td>–</td></tr>
  <tr><td><strong className="glow-green">McCool</strong></td><td>6–8</td><td>7–9</td><td><Arrow dir="up" change="1" /></td></tr>
  <tr><td><strong className="glow-green">Mish</strong></td><td>5–9</td><td>7–9</td><td><Arrow dir="up" change="1" /></td></tr>
  <tr><td><strong className="glow-green">JD</strong></td><td>6–8</td><td>6–10</td><td><Arrow dir="down" change="2" /></td></tr>
  <tr><td><strong className="glow-green">Welsch</strong></td><td>4–10</td><td>4–10</td><td>–</td></tr>
  <tr><td><strong className="glow-green">Shaw</strong></td><td>2–12</td><td>2–14</td><td>–</td></tr>
</tbody>

        </table>
      </div>

      <h3>🎙️ The Hunt Begins</h3>
      <p>Dawn breaks over the fantasy wilderness. The air hums with tension — predators rising from slumber, eyes locked on their unsuspecting prey. For every roar of triumph, there will be a whimper. For every feast, a carcass left behind.</p>

      {/* Gif 2 goes here */}
      <img src={week8loop2} alt="Week 8 Loop 2" className="recap-media" />

      <h3>🏆 High Score of the Week</h3>
      <h4><strong>Welsch</strong> devours <strong>Mark</strong> — 187 to 80</h4>

      {/* original text + appended visual arrows */}
     
      
<p>
  <strong>Mark</strong> 9–7 <Arrow dir="down" change="1" /> | <strong>Welsch</strong> 6–10 –
</p>


      <p>In the murky depths, a shadow moves.</p>
      <p><strong>Welsch</strong>, the great apex shark, circles a wounded creature thrashing helplessly near the surface.</p>
      <p><strong>Mark</strong> — four players on bye, three barely alive — never stood a chance.</p>
      <p>Then comes the strike.</p>
      <p>Six players explode past twenty points, Tucker Kraft leading the frenzy with thirty-four.</p>
      <p>When the feeding stops, there’s nothing left but bubbles… and shame.</p>

      {/* Gif 3 goes here */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
  <source src={week8shark} type="video/mp4" />
</video>

      <h3>🥈 Second High Score</h3>
      <h4><strong>Fischer</strong> mauls <strong>McCool</strong> — 175 to 151</h4>
<p>
  <strong>Fischer</strong> 10–6 <Arrow dir="up" change="1" /> | <strong>McCool</strong> 7–9 <Arrow dir="up" change="1" />
</p>


      <p>From the mountains, the grizzly descends.</p>
      <p>
        <strong>Fischer’s</strong> paws crush everything in his path — <strong>James Cook</strong> and Derrick Henry tearing through the forest like unstoppable muscle.
      </p>
      <p>Below, <strong>McCool</strong>, a fever-mad deer, kicks wildly — brief flashes of brilliance before the claws find his throat.</p>
      <p>Rice avoids prison long enough to join the slaughter.</p>
      <p>The bear eats well tonight.</p>

      {/* Gif 4 goes here */}
     <video autoPlay loop muted playsInline preload="auto" className="recap-media">
  <source src={week8bear} type="video/mp4" />
</video>

      <h3>🥉 Third High Score</h3>
      <h4><strong>Debo</strong> slaughters <strong>Gus</strong> — 154 to 102</h4>

<p>
  <strong>Debo</strong> 12–4 <Arrow dir="up" change="1" /> (#1) | <strong>Gus</strong> 8–8 –
</p>

      <p>Deep in the grasslands, a rattlesnake strikes again and again.</p>
      <p>But <strong>Debo</strong>, the honey badger, feels no pain.</p>
      <p>Mahomes and Breece Hall rip chunks from the scoreboard as <strong>Debo</strong> rises, blood-mouthed and fearless, to claim the #1 perch.</p>
      <p><strong>Gus</strong> thrashes, fangs snapping, but his tight end sleeps through Tight End Week — a fatal mistake.</p>
      <p>The honey badger has zero fucks left to give.</p>

      {/* Gif 5 goes here */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
  <source src={week8honey} type="video/mp4" />
</video>

      <h3>🦁 The Lion and the Donkey</h3>
      <h4><strong>Mish</strong> annihilates <strong>Marcello</strong> — 102 to 68</h4>

<p>
  <strong>Marcello</strong> 11–5 <Arrow dir="down" change="1" /> | <strong>Mish</strong> 7–9 <Arrow dir="up" change="1" />
</p>


      <p>Across the savannah, a roar echoes.</p>
      <p><strong>Mish</strong> — the lion — emerges from the dust, hungry and unbothered.</p>
      <p><strong>Marcello</strong> limps into view, a three-legged donkey braying helplessly.</p>
      <p>The hunt lasts mere moments.</p>
      <p>Two Chicago Bears RBs at <strong>Mish’s</strong> side, Gadsden and his kicker leading the charge, and soon the carcass lies still.</p>
      <p>Every one of <strong>Marcello’s</strong> players scored… yet none survived.</p>
      <p>Nature can be cruel.</p>
      <p>And <strong>Mish</strong>? He’s just doing what lions do.</p>

      {/* Gif 6 goes here */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
  <source src={week8lion} type="video/mp4" />
</video>

      <h3>🍩 Barely Worth Mentioning (Runner-Up)</h3>
      <h4><strong>Scham-Balls</strong> out-waddles <strong>JD</strong> — 101 to 83</h4>

<p>
  <strong>Scham-Balls</strong> 9–7 – | <strong>JD</strong> 6–10 <Arrow dir="down" change="2" />
</p>

      <p>In this strange corner of the ecosystem, chaos reigns.</p>
      <p>A glitter-covered predator in a princess gown chases a rolling feast — a donut on a string.</p>
      <p><strong>JD</strong> nearly escapes, propelled by two stars over twenty points… but the rest of his team collapses like soggy pastry.</p>
      <p>The princess feeds again.</p>

      {/* Gif 7 goes here */}
     <video autoPlay loop muted playsInline preload="auto" className="recap-media">
  <source src={week8princess} type="video/mp4" />
</video>

      <h3>🐸 Barely Worth Mentioning</h3>
      <h4><strong>DD</strong> edges <strong>Shaw-Balls</strong> — 93 to 87</h4>

<p>
  <strong>DD</strong> 9–7 – | <strong>Shaw-Balls</strong> 2–14 –
</p>

      <p>A swamp stirs.</p>
      <p>The frog-muppet lurks beneath the surface, eyes unblinking.</p>
      <p>When the helpless kitten approaches to drink, the strike is quick — awkward, maybe, but deadly enough.</p>
      <p>Both will be forgotten by dusk, but one hops away a victor.</p>

      {/* Gif 8 goes here */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
  <source src={week8frog} type="video/mp4" />
</video>

    
      <p>And so the sun sets on Week 8.</p>
      <p>The predators rest, bellies full, as the weak limp into the shadows to heal — or to hide.</p>
      <p>But make no mistake.</p>
      <p>In this league, mercy is extinct.</p>
      <p>Next week, new prey will stumble into the clearing, and the feeding will begin again.</p>

      <p><strong>Mish Out.</strong></p>

      {/* Gif 9 & 10 go here */}
      <img src={week8loop9} alt="Week 8 Loop 9" className="recap-media" />
<img src={week8loop10} alt="Week 8 Loop 10" className="recap-media" />
    </article>
  );
}

/** ---- 2025 WEEK 9 CONTENT ---- */
function Recap2025Week9() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      {/* 🎧 Audio CTA (hook your Mediai mp3 later) */}
      <div className="voiceover-bar">
        <h3>🎧 Week 9 Recap — Cartman Voiceover</h3>
        <AudioPlayer src={week9VO} label="Week 9 Recap — Cartman Voiceover" />
      </div>

      {/* 1) Top GIF */}
      <img src={w9gif1} alt="Week 9 Loop 1" className="recap-media" />

      {/* 2) Standings movement table (Week 8 → Week 9) */}
      <h3>📊 Movement Across the Board (Week 8 → Week 9)</h3>
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 8 Rank</th>
              <th>Week 9 Rank</th>
              <th>Movement</th>
            </tr>
          </thead>
          <tbody>
            {/* Sorted by Week 9 rank */}

  <tr><td><strong className="glow-green">Marcello</strong></td><td>2</td><td>1</td><td><Arrow dir="up" change={1} /></td></tr>
  <tr><td><strong className="glow-green">Debo</strong></td><td>1</td><td>2</td><td><Arrow dir="down" change={1} /></td></tr>
  <tr><td><strong className="glow-green">Mark</strong></td><td>4</td><td>3</td><td><Arrow dir="up" change={1} /></td></tr>
  <tr><td><strong className="glow-green">DD</strong></td><td>6</td><td>4</td><td><Arrow dir="up" change={2} /></td></tr>
  <tr><td><strong className="glow-green">Fischer</strong></td><td>3</td><td>5</td><td><Arrow dir="down" change={2} /></td></tr>
  <tr><td><strong className="glow-green">Gus</strong></td><td>7</td><td>6</td><td><Arrow dir="up" change={1} /></td></tr>
  <tr><td><strong className="glow-green">Champ-Balls</strong></td><td>5</td><td>7</td><td><Arrow dir="down" change={2} /></td></tr>
  <tr><td><strong className="glow-green">Mish</strong></td><td>9</td><td>8</td><td><Arrow dir="up" change={1} /></td></tr>
  <tr><td><strong className="glow-green">JD</strong></td><td>10</td><td>9</td><td><Arrow dir="up" change={1} /></td></tr>
  <tr><td><strong className="glow-green">McCool</strong></td><td>8</td><td>10</td><td><Arrow dir="down" change={2} /></td></tr>
  <tr><td><strong className="glow-green">Welsch</strong></td><td>11</td><td>11</td><td>&mdash;</td></tr>
  <tr><td><strong className="glow-green">Shaw-Balls</strong></td><td>12</td><td>12</td><td>&mdash;</td></tr>
          </tbody>
        </table>
      </div>

      {/* 3) Intro (Cartman tone) */}
      <h2>🦈 Week 9 — Respect My Authoritah</h2>
      <p>helloooo children. gather ’round while <strong className="glow-green">Mish</strong> explains why some of you are apex predators and some of you are confused squirrels who forgot to wear cups.</p>

      {/* 1) Top GIF */}
      <img src={w9gif1} alt="Week 9 Loop 1" className="recap-media" />

      {/* 4) Recap 1 — High Score of the Week */}
      <h3>🏆 High Score of the Week</h3>
      <h4>
        <strong className="glow-green">JD</strong> (155) bulldozes <strong className="glow-green">Debo</strong> (88)
      </h4>
      <p>
Brock. Freaking. Bowers drops 44, and <strong className="glow-green">JD</strong> finally remembers what the end zone looks like. 
Charbonnet + Keenan tried to sandbag him with a combined 11, but it didn’t matter—this was a five-alarm pantsing. 
<strong className="glow-green">Debo</strong>, buddy… Mahomes at 11, Vidal at 3, and a bench that looked like a hospice ward on BYE week. You didn’t just lose; 
you evacuated the #1 perch. 
Down to #2 you go. Respectfully: HAHAHA.
      </p>

      {/* MP4 #1 */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
        <source src={w9mp4a} type="video/mp4" />
      </video>

      {/* 5) Recap 2 — 2nd & 6th High */}
      <h3>🥈 2nd High Score & 6th High Score</h3>
      <h4>
        <strong className="glow-green">Mark</strong> (153) rides CMC past <strong className="glow-green">Gus</strong> (128.9)
      </h4>
      <p>
CMC tossed <strong className="glow-green">Mark</strong> the car keys and said “don’t crash,” and he did not—35 and chill. 
<strong className="glow-green">Gus</strong> had three bright lights (Flacco 45, Kicker 18, Warren 17) and then… 
the Bears scored 47 without Odunze catching a single ball, which is comedy so pure it belongs 
in a museum. Silver lining for <strong className="glow-green">Gus</strong>: you edged <strong className="glow-green">Fischer</strong> by 0.1 to sneak into the Top-6 party. 
That’s the fantasy equivalent of squeezing under a garage door with an erection.
      </p>

      {/* MP4 #2 */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
        <source src={w9mp4b} type="video/mp4" />
      </video>

      {/* 6) Recap 3 — 3rd High */}
      <h3>🥉 3rd High Score</h3>
      <h4>
        <strong className="glow-green">DD</strong> (143) unplugs <strong className="glow-green">McCool</strong> (110.06)
      </h4>
      <p>
Herbert 33, JSN 23, Jeanty 20, and Quinton Johnston crawls out of the crypt for 15 like “remember me?” 
<strong className="glow-green">McCool</strong> finally gets life from Harrison Jr., but then gets a straight-up zero from McNichols and only 8 from Jonathan Taylor. 
Also, Aaron Rodgers… consider this your official “eat a dick" from <strong className="glow-green">McCool</strong>. <strong className="glow-green">DD</strong> to the moon—and up the standings.
      </p>

      {/* MP4 #3 */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
        <source src={w9mp4c} type="video/mp4" />
      </video>

      {/* 7) Recap 4 — 4th & 7th High */}
      <h3>4th High Score & 7th High Score</h3>
      <h4>
        <strong className="glow-green">Mish</strong> (139) outlasts <strong className="glow-green">Fischer</strong> (128.8)
      </h4>
      <p>
MNF dagger from Brissett. <strong className="glow-green">Mish</strong> cashes it, walks off like a villain. 
Both of us benched the Bears stack that combined for 70 (Caleb + DJ Moore in that 100-point circus), 
which is the kind of decision that keeps a man awake at night, staring at the ceiling, whispering “why.” 
<strong className="glow-green">Fischer</strong> misses Top-6 by 0.1—and yeah, he’s still the points leader… 
slowly sinking to rank 5 like a piano in quicksand. Sad music plays. I laugh.
      </p>

      {/* MP4 #4 */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
        <source src={w9mp4d} type="video/mp4" />
      </video>

      {/* 8) Recap 5 — 5th High */}
      <h3>5th High Score</h3>
      <h4>
        <strong className="glow-green">Marcello</strong> (133) over <strong className="glow-green">Champ-Balls</strong> (121)
      </h4>
      <p>
Rematch of last year’s cowboy sparkle pageant. <strong className="glow-green">Marcello's</strong> RBs punched, TE McBride sealed it late Monday, 
and he snatched the #1 spot in the league back like it was store credit. 
<strong className="glow-green">Champ-Balls</strong> got solid QB play—but a big, beautiful zero at TE. 
You can’t bring a blank to a knife fight, pal. Out of the Top-6 you drip, toodles you fabulous cowboys.
      </p>

      {/* MP4 #5 */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
        <source src={w9mp4e} type="video/mp4" />
      </video>

      {/* 9) Recap 6 — Barely Worth Mentioning */}
      <h3>🍩 Barely Worth Mentioning Matchup of the Week</h3>
      <h4>
        <strong className="glow-green">Welsch</strong> (117) edges <strong className="glow-green">Shaw-Balls</strong> (108)
      </h4>
      <p>
        Dumpster-fire matinee. Ticket price: a half-eaten corn dog and your dignity. 
        <strong className="glow-green">Shaw-Balls</strong>s loses Jayden Daniels (again), I think <strong className="glow-green">Shaw-Balls</strong> placed a hex on everyone he drafted.
        Meanwhile <strong className="glow-green">Welsch</strong> waves goodbye to Tucker Kraft. Somehow it wasn’t the worst week for <strong className="glow-green">Welsch</strong>, 
        but just not good enough.
      </p>

      {/* MP4 #6 */}
      <video autoPlay loop muted playsInline preload="auto" className="recap-media">
        <source src={w9mp4f} type="video/mp4" />
      </video>

      {/* 10) Outro */}
      <p>don’t bench free points, don’t trust Rodgers quotes, and for the love of God wear a cup. respect my authoritah!</p>
      <p><em>-Mish Out!</em></p>

      {/* 11) Final GIFs */}
      <img src={w9gif4} alt="Week 9 Loop 4" className="recap-media" />
      <img src={w9gif5} alt="Week 9 Loop 5" className="recap-media" />
    </article>
  );
}

/** ---- 2025 WEEK 10 CONTENT (FIXED ORDER) ---- */
function Recap2025Week10() {
  // ---- standings data (Week 9 -> Week 10) ----
  const standingsPrev = useMemo(
    () => ([
      { manager: "Mish", rank: 8 },
      { manager: "Champ-Balls", rank: 7 },
      { manager: "Welsch", rank: 11 },
      { manager: "McCool", rank: 10 },
      { manager: "DD", rank: 4 },
      { manager: "JD", rank: 9 },
      { manager: "Debo", rank: 2 },
      { manager: "Mark", rank: 3 },
      { manager: "Fischer", rank: 5 },
      { manager: "Shaw-Balls", rank: 12 },
      { manager: "Marcello", rank: 1 },
      { manager: "Gus", rank: 6 },
    ]),
    []
  );

  const standingsCurr = useMemo(
    () => ([
      { manager: "Mish", rank: 8 },
      { manager: "Champ-Balls", rank: 7 },
      { manager: "Welsch", rank: 10 },
      { manager: "McCool", rank: 9 },
      { manager: "DD", rank: 4 },
      { manager: "JD", rank: 6 },
      { manager: "Debo", rank: 2 },
      { manager: "Mark", rank: 3 },
      { manager: "Fischer", rank: 5 },
      { manager: "Shaw-Balls", rank: 12 },
      { manager: "Marcello", rank: 1 },
      { manager: "Gus", rank: 11 },
    ]),
    []
  );

  const movement = useMemo(() => {
    const prevMap = new Map(standingsPrev.map(x => [x.manager, x.rank]));
    return standingsCurr
      .slice()
      .sort((a, b) => a.rank - b.rank)
      .map(row => {
        const prevRank = prevMap.get(row.manager) ?? row.rank;
        const delta = prevRank - row.rank; // + = moved up
        return { ...row, prevRank, delta };
      });
  }, [standingsPrev, standingsCurr]);

  // ---- tiny helpers ----
  const Arrow = ({ change }) => {
    if (change === 0) return <span>—</span>;
    const up = change > 0;
    return <span className={`arrow ${up ? "up" : "down"}`}>{up ? "▲" : "▼"} {Math.abs(change)}</span>;
  };
  const Gif = ({ src, alt }) => <img src={src} alt={alt} className="recap-gif" loading="lazy" />;
  const Video = ({ src, label }) => (
    <figure className="recap-video">
      <video controls preload="metadata" playsInline>
        <source src={src} type="video/mp4" />
      </video>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );

  // ---- matchups (same content; order handled below) ----
  const matchupsRaw = [
    {
      home: { name: "Mish", score: 125, mp4: w10mp4Mish },
      away: { name: "McCool", score: 145, mp4: w10mp4McCool },
      headline: "2nd & 5th Highest Scores",
      notes:
        `Mish knew he was beat Sunday morning with JT going off for McCool in Berlin — just hoped to sneak into top-6.
Aside from JT, McCool didn’t have much going, average-to-below-average from most of his guys. 
Mish left ~30 on the bench (would’ve been two wins and jump to 5th). But that didn’t happen, did it?
McCool puts himself firmly in striking distance of the playoffs; Mish is still in it but needs to build the point total.`,
    },
    {
      home: { name: "Gus", score: 113, mp4: w10mp4Gus },
      away: { name: "Shaw-Balls", score: 124, mp4: w10mp4Shaw },
      headline: "6th Highest Score of the Week",
      notes:
        `Shaw-Balls collects two wins and isn’t even in sniffing distance of 11th anymore — congrats, and hey, no players hospitalized this week.
Gus… holy shit, man. BYE-week hell at the worst time. With the basement boys popping off, Gus free-falls from 6th to 11th.`,
    },
    {
      home: { name: "Debo", score: 100, mp4: w10mp4Debo },
      away: { name: "Marcello", score: 163, mp4: w10mp4Marcello },
      headline: "High Score of the Week",
      notes:
        `#1 vs #2 and Marcello detonates. He leapfrogs Debo **and** Mark in total points for 2nd-most in the league.
Third high score of the season; nobody “went off,” just four players in the 20s and four in double digits. 
It’s his 3rd week out of 4 at #1. Debo’s not in danger of falling out of top-6, but the top-2 is crowded.
He loses Garrett Wilson but has WR depth — chalk it up to a bad week.`,
    },
    {
      home: { name: "JD", score: 131, mp4: w10mp4JD },
      away: { name: "Mark", score: 91, mp4: w10mp4Mark },
      headline: "4th High Score & Low Score Combo",
      notes:
        `JD just keep winning going 6-0 the last 3 weeks and he finds himself in the top 6 standing for the first time this year. 
        This is reminiscent of the year he won the ‘ship. Nobody really went off for JD but he is FINALLY getting some consistent play out of 
        Trev Henderson giving him 29 points this week. Mark got the lowest score of the week and is now in danger of dropping to the basement with 
        another bad week or two. He’s got an advantage with points so he probably won’t drop too far. 
        I’d say most of his players disappointed except for Matt Stafford on his bench. Wah wah waaaah`,
    },
    {
      home: { name: "Champ-Balls", score: 123, mp4: w10mp4Scham },
      away: { name: "Fischer", score: 110, mp4: w10mp4Fischer },
      headline: "Barely Worth Mentioning Matchup of the Week",
      notes:
        `Scham keeps up the one-win/one-loss dance and just misses top-6 again — even with Gibbs dropping 39. 
Probably didn’t help to get ~7 total from TE + two FLEX + K, maybe… just maybe.
Fischer’s on a six-loss skid but survived in top-6 thanks to his early-season points avalanche; bad weeks haven’t been *that* bad.
DJ Moore goose egg’d him — bit by the BEARS bug. One more bad week is survivable… maybe only one.`,
    },
    {
      home: { name: "Welsch", score: 139, mp4: w10mp4Matt },
      away: { name: "DD", score: 118, mp4: w10mp4DD },
      headline: "3rd High Score of the Week",
      notes:
        `Matt shows signs of life and climbs out of 11th — within striking distance of top-6 now. Amazing what one week can do. 
Achane drops 42 vs the Bills, plus a couple solid helpers. 
DD takes two losses but sits tight at 4th; one more dud and he could slip out of top-6 on points.
He’s one of three at 1,188 total — the other two are already in the basement. Roster says “unlikely,” but who TF knows?`,
    },
  ];

  const matchups = useMemo(() => {
    const rankNow = new Map(standingsCurr.map(x => [x.manager, x.rank]));
    return matchupsRaw
      .map(m => {
        const top = Math.max(m.home.score, m.away.score);
        const margin = Math.abs(m.home.score - m.away.score);
        const bestRank = Math.min(rankNow.get(m.home.name) ?? 99, rankNow.get(m.away.name) ?? 99);
        return { ...m, _top: top, _margin: margin, _bestRank: bestRank };
      })
      .sort((x, y) => y._top - x._top || y._margin - x._margin || x._bestRank - y._bestRank);
  }, [matchupsRaw, standingsCurr]);

  return (
    <article style={{ marginTop: "1.25rem" }}>

      {/* 0) STANDINGS (first) */}
      <h2>📊 Standings — Week 9 ➜ Week 10</h2>
      <div className="table-wrap">
        <table className="movement-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Manager</th>
              <th>Prev</th>
              <th>Δ</th>
            </tr>
          </thead>
          <tbody>
            {movement.map((row) => (
              <tr key={row.manager}>
                <td>{row.rank}</td>
                <td><strong className="glow-green">{row.manager}</strong></td>
                <td>{row.prevRank}</td>
                <td><Arrow change={row.delta} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 1) INTRO (second) */}
      <h2>🦈 Week 10 — The Field Narrows</h2>
      <p>
        As you can see, the field has narrowed considerably. <strong>9 people</strong> on the bubble. One bad week and{" "}
        <strong>Mark</strong>, <strong>DD</strong>, <strong>Fischer</strong> can find themselves in the basement (ahem, <strong>Gus</strong>). One good week and{" "}
        <strong>Gus</strong>, <strong>Welsch</strong>, <strong>McCool</strong>, <strong>Mish</strong>, <strong>Champ-Balls</strong>{" "}
        can rocket into the top 6. Shit’s getting interesting. All the top-6 scores this week — except <strong>Marcello</strong> — came from the bottom-six crowd (well, except <strong>Champ-Balls</strong>).
        And <strong>Champ-Balls</strong> even handed <strong>Fischer (5th)</strong> a head-to-head loss. Blood bath for the top-6. 
      </p>
      <Gif src={w10gif1} alt="Week 10 intro sting" />

      {/* 2) WEEK 11 PREVIEW (third) */}
      <h3>🔮 Week 11 Preview & Implications</h3>
      <p><strong>Champ-Balls vs Mish</strong>: They are both 10-10. Two wins for <strong>Mish</strong> or two wins for <strong>Champ-Balls</strong> and one of 
      us will likely be in 
      the top 6 standings. If we split wins like we have been doing, probably staying put. Two losses for either one of us, probably drop to 
      10th or 11th.</p>
      <p><strong>McCool vs Matt</strong>: Two wins for either and they have a chance at top 6 in standings, split wins they stay put, two losses they 
      stay put. </p>
      <p><strong>Gus vs DD</strong>: They have same point total but <strong>Gus</strong> is 11th and <strong>DD</strong> is 4th. If <strong>Gus</strong> gets two wins 
      he probably moves up a spot or 
      two. Split wins he stays put. Two losses he stays put. If <strong>DD</strong> gets two wins he probably stays put or moves up one maybe. Split
       wins stays 
      put or moves down a spot. Two losses he probably gets knocked out of top 6 depending on <strong>Fischer</strong> and <strong>JD’s and Champ-Balls and Mish’s</strong> performances. </p>
      <p><strong>Mark vs Marcello</strong>: If <strong>Mark</strong> gets two wins he either moves up a spot or stays put depending on Debo’s week. Split wins he 
      either stays put or moves down depending on <strong>Debo and DD’s</strong> perfmances. Two losses he’s most likely still in the top 6 standings but who TF knows. </p>
      <p><strong>Fischer vs Debo</strong>: These two were dominating at one point in the season but one of these two will not be happy if they lose 
      twice or hell even one loss would suck, especially for <strong>Fischer</strong>. Two wins for <strong>Debo</strong> keeps him at number 2 in standings. Split wins probably 
      still at number 2 but Mark could easily take that spot if he gets two wins. Two losses and suddenly he has risk of moving out of the top 6 
      in standings. <strong>Fischer</strong> is in much worse situation. Two wins gives him cushion but he probably doesn’t move up much. Split wins he could drop 
      out of top 6 but unlikely. Two losses and bye bye top 6 for our point leader…probably.</p>
      <p><strong>JD vs Shaw-Balls</strong>: <strong>JD</strong>, with the exception of <strong>Marcello</strong>, is probably the hottest team in the league right now. He is averaging 
      138 points the last 5 weeks, and that is with one of those weeks only getting 83 points. Two wins probably moves him a spot or two. Split wins 
      he probably stays at 6th. Two losses and it’s back in the basement. <strong>Shaw-Balls? Shaw-Balls</strong> is fucked. </p>
      <Gif src={w10gif2} alt="Week 11 preview sting" />

      {/* 3) MATCHUP RECAPS (fourth) */}
      <h2>🏈 Week 10 Matchups</h2>
      <p><em>Click videos to play with sound.</em> No autoplay — we’re classy degenerates.</p>

      {matchups.map((m, i) => {
        const winner = m.home.score >= m.away.score ? m.home : m.away;
        const loser  = m.home.score <  m.away.score ? m.home : m.away;
        return (
          <section key={i} className="matchup">
            <h3>
              {m.headline}:{" "}
              <strong className="glow-green">{winner.name}</strong> over{" "}
              <strong className="glow-green">{loser.name}</strong>{" "}
              ({winner.score}–{loser.score})
            </h3>

            <div className="media-row">
  <div className="media-col">
    <h4 className="glow-green"><strong>{m.home.name} — {m.home.score}</strong></h4>
    <Video src={m.home.mp4} />
  </div>
  <div className="media-col">
    <h4 className="glow-green"><strong>{m.away.name} — {m.away.score}</strong></h4>
    <Video src={m.away.mp4} />
  </div>
</div>


            <p>{m.notes}</p>
          </section>
        );
      })}

      {/* 4) OUTRO (last) */}
      <h3>🎬 Outro</h3>
      <p>
        If your squad shat the bed this week, enjoy it, taste it, now you know what it feels like! If you face-planted, hydrate, blame your kicker,
        and pretend it was “all part of the plan.” Two weeks from now we’ll call this chaos “parity.”</p> 
      <p>
        – <strong>Mish Out</strong>
      </p>
     <h4 className="glow-green"><strong>World’s Most Interesting Cat — Stay Thirsty My Friends.</strong></h4>
<Video src={w10mp4Cat} />

    </article>
  );
}
/** ---- 2025 WEEK 11 CONTENT ---- */
function Recap2025Week11() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 11 writeup</h2>

      <p>
        Only 3 more weeks until playoffs, six losses and six wins up for grabs. Week 11 was another blood bath and a lot
        of movements in the standings.{" "}
        <span>
          At this point half the league is doing playoff math like it&apos;s a Powerball ticket, and the other half is
          wondering if there&apos;s a way to put their whole roster on IR and emotionally tap out.
        </span>
      </p>

      <h3>📊 Week 10 → Week 11 Standings Movement</h3>
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 10 Rank</th>
              <th>Week 11 Rank</th>
              <th>Movement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong className="glow-green">Marcello</strong></td>
              <td>1</td>
              <td>1</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Fischer</strong></td>
              <td>5</td>
              <td>2</td>
              <td><Arrow dir="up" change="3" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">JD</strong></td>
              <td>6</td>
              <td>3</td>
              <td><Arrow dir="up" change="3" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Debo</strong></td>
              <td>2</td>
              <td>4</td>
              <td><Arrow dir="down" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Champ-Balls</strong></td>
              <td>7</td>
              <td>5</td>
              <td><Arrow dir="up" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">DD</strong></td>
              <td>4</td>
              <td>6</td>
              <td><Arrow dir="down" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">McCool</strong></td>
              <td>9</td>
              <td>7</td>
              <td><Arrow dir="up" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Mark</strong></td>
              <td>3</td>
              <td>8</td>
              <td><Arrow dir="down" change="5" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Welsch</strong></td>
              <td>10</td>
              <td>9</td>
              <td><Arrow dir="up" change="1" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Mish</strong></td>
              <td>8</td>
              <td>10</td>
              <td><Arrow dir="down" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Gus</strong></td>
              <td>11</td>
              <td>11</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Shaw-Balls</strong></td>
              <td>12</td>
              <td>12</td>
              <td>–</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* {week-11-loop-1.gif} */}
      <Gif src={w11gif1} alt="Week 11 loop 1" />

      {/* HIGH SCORE OF THE WEEK */}
      <h3><strong className="glow-green">High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">Marcello</strong> (152) defeats{" "}
        <strong className="glow-green">Mark</strong> (99){" "}
        <span>
          [<strong className="glow-green">Marcello</strong> stays #1 |{" "}
          <strong className="glow-green">Mark</strong> <Arrow dir="down" change="5" /> to #8]
        </span>
      </h4>

      <p>
        <strong className="glow-green">Marcello&apos;s</strong> team is doing what{" "}
        <strong className="glow-green">Marcello&apos;s</strong> team does, it sniffs your dog&apos;s butt then takes a dump on your
        yard. 4th high score of the season, second in a row.
      </p>
      <p>
        <strong className="glow-green">Mark</strong> is free falling right now with his 4th loss in a row. He has been in the top 6
        standings the entire season but his team has decided to torture{" "}
        <strong className="glow-green">Mark</strong> right before the playoffs. He has a decent enough point advantage over several
        people in the top 6 so he&apos;s still got some hope.
      </p>

      {/* {week-11-loop-2.gif} */}
      <Gif src={w11gif2} alt="Week 11 loop 2" />

      {/* 2ND HIGH SCORE */}
      <h3><strong className="glow-green">2nd High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">Champ-Balls</strong> (134) defeats{" "}
        <strong className="glow-green">Mish</strong> (106){" "}
        <span>
          [<strong className="glow-green">Champ-Balls</strong> <Arrow dir="up" change="2" /> to #5 |{" "}
          <strong className="glow-green">Mish</strong> <Arrow dir="down" change="2" /> to #10]
        </span>
      </h4>

      <p>
        <strong className="glow-green">Champ-Balls</strong> managed to pull himself back into the top 6 standings after spending the
        last two weeks in the basement. Super glad his get-right week was against me. If Josh Allen scored a normal amount of
        points I would have won and <strong className="glow-green">Champ-Balls</strong> would be in the basement. He moves up two
        spots to #5 instead.
      </p>
      <p>
        <strong className="glow-green">Mish</strong>, well <strong className="glow-green">Mish</strong> is going to blame Da Bears
        again. 19 points from the QB and RB total, fml. My hopes of the playoffs are all but gone, I moved down 2 spots to 10th.
      </p>
      <p>
        This game was basically Josh Allen walking into{" "}
        <strong className="glow-green">Mish&apos;s</strong> house, finishing his beer, petting his dog, and then punching him in
        the dick on the way out. And somehow <strong className="glow-green">Mish</strong> is still going to say &quot;we&quot; when
        talking about the Bears.
      </p>

      {/* {week-11-loop-3.gif} */}
      <Gif src={w11gif3} alt="Week 11 loop 3" />

      {/* 3RD HIGH SCORE */}
      <h3><strong className="glow-green">3rd High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">JD</strong> (125) defeats{" "}
        <strong className="glow-green">Shaw-Balls</strong> (89){" "}
        <span>
          [<strong className="glow-green">JD</strong> <Arrow dir="up" change="3" /> to #3 |{" "}
          <strong className="glow-green">Shaw-Balls</strong> stays #12]
        </span>
      </h4>

      <p>
        The only bad news for <strong className="glow-green">JD</strong> about this week is Chase just got suspended for 1 game for
        spitting on someone. I mean for fucks sake, what is the deal with grown men spitting on each other?{" "}
        <strong className="glow-green">JD</strong>, any thoughts?{" "}
        <strong className="glow-green">JD</strong> is up 6 spots from two weeks ago and up 3 spots from last week. He has the 3rd
        highest point total in the top 6 so good luck getting rid of him.
      </p>
      <p>
        <strong className="glow-green">Shaw-Balls&apos;</strong> team did what <strong className="glow-green">Shaw-Balls&apos;</strong>{" "}
        team does, it sniffed your dog&apos;s butt then spray-farted diarrhea all over itself. Oh yeah, and another one of his best
        players just got injured and his QB got a concussion during the game. Can&apos;t make this shit up. At least we got to see
        Shadeur Sanders get served a hot steaming pile of shut-the-fuck-up. You should pick him up, Shaw.{" "}
        <strong className="glow-green">Shaw-Balls</strong> is the first team that has been eliminated from the playoffs, not
        technically, but c&apos;mon, it&apos;s basically true.
      </p>
      <p>
        If there was a relegation system, <strong className="glow-green">Shaw-Balls</strong> would be in a 6-team league with
        three bots and still finish 7th this year.
      </p>

      {/* {week-11-loop-4.gif} */}
      <Gif src={w11gif4} alt="Week 11 loop 4" />

      {/* 4TH & 5TH HIGH SCORE */}
      <h3><strong className="glow-green">4th and 5th High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">McCool</strong> (118) defeats{" "}
        <strong className="glow-green">Welsch</strong> (118){" "}
        <span>
          [<strong className="glow-green">McCool</strong> <Arrow dir="up" change="2" /> to #7 |{" "}
          <strong className="glow-green">Welsch</strong> <Arrow dir="up" change="1" /> to #9]
        </span>
      </h4>

      <p>Close one here!</p>
      <p>
        <strong className="glow-green">McCool</strong> had the solid FLEX play of Michael Wilson. Good thing too, he only got 1.5
        points from his RBs. How TF does that even happen? <strong className="glow-green">McCool</strong> moved up 2 spots to 7th,
        slowly climbing himself out of the basement. He has a point advantage over 4 of the top 6 so his chances are looking pretty
        good for a playoff push.
      </p>
      <p>
        <strong className="glow-green">Welsch</strong> really needed 2 wins here to give himself a cushion, but he&apos;s still got a
        shot at the playoffs. If he wins out it&apos;s probably a sure thing.
      </p>
    

      {/* {week-11-loop-5.gif} */}
      <Gif src={w11gif5} alt="Week 11 loop 5" />

      {/* 6TH HIGH SCORE */}
      <h3><strong className="glow-green">6th highest score of the week</strong></h3>
      <h4>
        <strong className="glow-green">Fischer</strong> (117) defeats{" "}
        <strong className="glow-green">Debo</strong> (101){" "}
        <span>
          [<strong className="glow-green">Fischer</strong> <Arrow dir="up" change="3" /> to #2 |{" "}
          <strong className="glow-green">Debo</strong> <Arrow dir="down" change="2" /> to #4]
        </span>
      </h4>

      <p>
        <strong className="glow-green">Fischer</strong> finally breaks his 6 game losing streak against his partner in crime. Huge
        win for him as well, shooting him up 3 spots to 2nd place. That&apos;s probably the highest he can hope for now that{" "}
        <strong className="glow-green">Marcello</strong> has all but locked in 1st place. If{" "}
        <strong className="glow-green">Fischer</strong> goes 3-3 or better he is probably safe, any worse than that and he could be
        eliminated.
      </p>
      <p>
        This is <strong className="glow-green">Debo&apos;s</strong> 6th loss in a row and he drops to 4th place. Three people in the
        bottom six have a point advantage or are within 7 points of <strong className="glow-green">Debo</strong> so another bad week
        or two for <strong className="glow-green">Debo</strong> would be no bueno. That means “holy fuck how did this happen” in
        Spanish.
      </p>
      <p>
       <strong className="glow-green">Debo</strong> went from &quot;catch me at the 1-seed bar&quot; to standing outside with
        a fake ID and a declined credit card while <strong className="glow-green">Fischer</strong> does shots inside.
      </p>

      {/* {week-11-loop-6.gif} */}
       <Gif src={w11gif6} alt="Week 11 loop 6" />

      {/* BARELY WORTH MENTIONING */}
      <h3><strong className="glow-green">Barely Worth Mentioning Matchup of the Week</strong></h3>
      <h4>
        <strong className="glow-green">DD</strong> (110) defeats{" "}
        <strong className="glow-green">Gus</strong> (87){" "}
        <span>
          [<strong className="glow-green">DD</strong> <Arrow dir="down" change="2" /> to #6 |{" "}
          <strong className="glow-green">Gus</strong> stays #11]
        </span>
      </h4>

      <p>
        <strong className="glow-green">DD</strong> gets the head-to-head win, helping him stay in the top 6, but he is in a very
        vulnerable position, like pillow-biting type position, fo real. He dropped two spots to 6th despite going 1-1 this week.
        He has a 50–100 point disadvantage on 3 players below him in the 7th, 8th and 9th positions. He probably needs to go 4-2 or
        5-1 to stay in the top 6 these next three weeks.
      </p>
      <p>
        <strong className="glow-green">Gus&apos;s</strong> 4 losses in a row have really hurt. His early season push has dried up and
        he stays at 11th. He has about as much hope as I do to make the playoffs at this point due to our low point totals. Crazier
        shit has happened, I&apos;ve never seen it, some guy said it might have happened once.
      </p>
      <p>
        If hope was fantasy points, <strong className="glow-green">Gus</strong> and{" "}
        <strong className="glow-green">Mish</strong> would still be projected for 67 points in a full PPR league with bonuses.
      </p>

      {/* {week-11-loop-7.gif} */}
      <Gif src={w11gif7} alt="Week 11 loop 7" />

      <h3><strong className="glow-green">Week 12 Matchups</strong></h3>

      <h4>
        <strong className="glow-green">Mish</strong> Vs. <strong className="glow-green">Debo</strong>
      </h4>
      <p>
        <strong className="glow-green">Mish</strong> could creep up a spot or two, or worst-case scenario move to 11th.{" "}
        <strong className="glow-green">Debo</strong> could move up a spot or two or get knocked out of the top 6. His RB situation is
        not good, I like my chances.
      </p>

      <h4>
        <strong className="glow-green">McCool</strong> Vs. <strong className="glow-green">Champ-Balls</strong>
      </h4>
      <p>
        <strong className="glow-green">McCool</strong> gets Jonathan Taylor back this week. Two wins for{" "}
        <strong className="glow-green">McCool</strong> and he is in the top 6. Split wins maybe. Two losses still in the basement.{" "}
        <strong className="glow-green">Champ-Balls</strong> same situation except two losses puts him back in the basement.
      </p>

      <h4>
        <strong className="glow-green">Welsch</strong> Vs. <strong className="glow-green">Gus</strong>
      </h4>
      <p>
        Two wins for <strong className="glow-green">Welsch</strong> maybe top 6, split wins or two losses still in the basement. No
        hopes for <strong className="glow-green">Gus</strong> to crack the top 6 this week but 4-2 or better next three weeks is a solid
        maybe.
      </p>

      <h4>
        <strong className="glow-green">Shaw-Balls</strong> Vs. <strong className="glow-green">Marcello</strong>
      </h4>
      <p>
        <strong className="glow-green">Shaw-Balls</strong> needs to go 4-0 the next two weeks to maintain his 12th spot. 6-0 he could
        get 11th. If he goes 0-6 he moves to 13th. <strong className="glow-green">Marcello</strong> would have to go 1-5 and{" "}
        <strong className="glow-green">Fischer</strong> 6-0 to get knocked out of the #1 spot. If he goes better than 1-5 he&apos;s got
        a first round playoff bye locked down.
      </p>

      <h4>
        <strong className="glow-green">Mark</strong> Vs. <strong className="glow-green">Fischer</strong>
      </h4>
      <p>
        One of the more significant matchups of the week. <strong className="glow-green">Mark</strong> needs a win or two to get back
        into the top 6. A win or two keeps <strong className="glow-green">Fischer</strong> in the top 6, two losses and he could end up
        in the basement, but not likely with his point advantage.
      </p>

      <h4>
        <strong className="glow-green">JD</strong> Vs. <strong className="glow-green">DD</strong>
      </h4>
      <p>
        Another significant matchup. One of these two will be in the bottom 6 after this week is over with{" "}
        <strong className="glow-green">DD</strong> being at the most risk. Anything but two wins for{" "}
        <strong className="glow-green">DD</strong> likely means a demotion.{" "}
        <strong className="glow-green">JD</strong> could still probably weather a 1-1 week and maybe even a 0-2 week.
      </p>

      <h3>Outro</h3>
      <p>
        Week 11 basically handed out emotional participation trophies. Some of you clawed into the top 6, some of you slid out of it
        like a wet bar of soap, and a couple of us are hanging on by dental floss and spite.
      </p>
      <p>
        If you&apos;re safely in, don&apos;t get cocky — one more week like{" "}
        <strong className="glow-green">Mark</strong> just had and you&apos;re down here in the gutter with{" "}
        <strong className="glow-green">Mish</strong> trying to talk yourself into &quot;mathematical possibility.&quot; If you&apos;re
        already in the gutter… fuck it, embrace the chaos and torch somebody&apos;s playoff hopes on your way out.
      </p>

      <p>
        - <strong className="glow-green">Mish Out!</strong>
      </p>

      {/* {week-11-loop-8.gif} */}
      <Gif src={w11gif8} alt="Week 11 loop 8" />
      {/* {week-11-loop-9.gif} */}
      <Gif src={w11gif9} alt="Week 11 loop 9" />
    </article>
  );
}
/** ---- 2025 WEEK 12 CONTENT ---- */
function Recap2025Week12() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 12 writeup</h2>

      <p>
        I know you probably don't care but Mish is not in a good mood this week. I got 2nd highest score in a league and lost and 
        eliminated from the playoff race, I also got elminated from my guillotine leage by 0.6pts because Chase had to spit on someone. 
        Ya I know I am bitching to an empty room but dammit, not a good fantasy year for me.</p>
      <p>
        Anyhoo, only 2 more weeks until playoffs, four losses and four wins up for grabs. Week 12 was meh, some movement. Most
        notable is <strong className="glow-green">Welsch</strong> climbing for the 4th week in a row and now in striking
        distance of the playoffs. And honestly, if <strong className="glow-green">Welsch</strong> is the one storming up
        the standings this late, the rest of you bubble teams should probably start pre-ordering your tutus and emotional
        support alcohol.
      </p>

      {/* {week-12-loop-1.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif1}
          alt="week-12-loop-1"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <p>
        I don’t think it mattered this week but <strong className="glow-green">Shaw-Balls</strong> phoned it in Week 12.
        Luckily he was playing <strong className="glow-green">Marcello</strong> and it wouldn’t have made a difference if{" "}
        <strong className="glow-green">Marcello</strong> lost or not. It could have had some serious implications for
        people though if he was playing someone on the bubble and then getting an easy win. Set your lineups folks, it
        doesn’t make a difference if you are out or not, it matters. It is the 2nd rule on the Champ Rules page. I’m not
        sure I’ve ever seen a worse matchup, it’s laughable. Shaw’s team is absolutely decimated. I haven’t seen this many
        red O’s since Russia decided to make their own Cheerios. Shaw-Balls on the left, Marcello on the right. 
      </p>

      {/* {shaw-1.PNG} and {shaw-2.PNG} side by side */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={shaw1}
          alt="shaw-1"
          style={{
            flex: "1 1 260px",
            maxWidth: "340px",
            borderRadius: "10px",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
        <img
          src={shaw2}
          alt="shaw-2"
          style={{
            flex: "1 1 260px",
            maxWidth: "340px",
            borderRadius: "10px",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Week 11 → Week 12 movement table */}
      <h3>📊 Week 11 → Week 12 Standings Movement</h3>
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 11 Rank</th>
              <th>Week 12 Rank</th>
              <th>Movement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong className="glow-green">Marcello</strong>
              </td>
              <td>1</td>
              <td>1</td>
              <td>–</td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Fischer</strong>
              </td>
              <td>2</td>
              <td>2</td>
              <td>–</td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Debo</strong>
              </td>
              <td>4</td>
              <td>3</td>
              <td>
                <Arrow dir="up" change="1" />
              </td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Champ-Balls</strong>
              </td>
              <td>5</td>
              <td>4</td>
              <td>
                <Arrow dir="up" change="1" />
              </td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">DD</strong>
              </td>
              <td>6</td>
              <td>5</td>
              <td>
                <Arrow dir="up" change="1" />
              </td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">JD</strong>
              </td>
              <td>3</td>
              <td>6</td>
              <td>
                <Arrow dir="down" change="3" />
              </td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Welsch</strong>
              </td>
              <td>9</td>
              <td>7</td>
              <td>
                <Arrow dir="up" change="2" />
              </td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Mark</strong>
              </td>
              <td>8</td>
              <td>8</td>
              <td>–</td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">McCool</strong>
              </td>
              <td>7</td>
              <td>9</td>
              <td>
                <Arrow dir="down" change="2" />
              </td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Mish</strong>
              </td>
              <td>10</td>
              <td>10</td>
              <td>–</td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Gus</strong>
              </td>
              <td>11</td>
              <td>11</td>
              <td>–</td>
            </tr>
            <tr>
              <td>
                <strong className="glow-green">Shaw-Balls</strong>
              </td>
              <td>12</td>
              <td>12</td>
              <td>–</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>
        <strong className="glow-green">High Score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Champ-Balls</strong> (148.42) defeats{" "}
        <strong className="glow-green">McCool</strong> (110).{" "}
        <span>
          [<strong className="glow-green">Champ-Balls</strong>{" "}
          <Arrow dir="up" change="1" /> to #4 | <strong className="glow-green">McCool</strong>{" "}
          <Arrow dir="down" change="2" /> to #9]
        </span>
      </h4>
      <p>
        -<strong className="glow-green">Champ-Balls</strong> protects his playoff position and actually moved up a spot.
      </p>
      <p>
        -<strong className="glow-green">McCool</strong> drops a couple of spots but still in the race.
      </p>
      <p>
        -I’m not going to lie, <strong className="glow-green">Champ-Balls&apos;</strong> team is really pissing me off this
        year. Last week Allen scored 55pts and the rest of his team was garbage, this week, Gibbs scored 58pts and ya, you
        guessed it, the rest of his team was garbage. I think part of my annoyance is how terrible my team is and losing to
        him last week, yes, I am butt-hurt.
      </p>
      <p>
        -<strong className="glow-green">McCool</strong> had a rough week, even if Gibbs scored 36pts less (his projection),
        he still would have lost by a point or two. JT had a bad week and may have cost McCool his chances at the playoffs this
        year. If JT has another week like that, <strong className="glow-green">McCool</strong> is going to be watching the playoffs the
        same way the rest of us watch his life choices: deeply confused and slightly concerned for his mental health.
      </p>

      {/* {week-12-loop-2.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif2}
          alt="week-12-loop-2"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <h3>
        <strong className="glow-green">2nd High Score of the week and 5th High Score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">DD</strong> (148.06) defeats{" "}
        <strong className="glow-green">JD</strong> (131.66){" "}
        <span>
          [<strong className="glow-green">DD</strong>{" "}
          <Arrow dir="up" change="1" /> to #5 | <strong className="glow-green">JD</strong>{" "}
          <Arrow dir="down" change="3" /> to #6]
        </span>
      </h4>
      <p>
        -<strong className="glow-green">DD</strong> just missed out on high score by one catch or 4 yards of rushing, ouch.
        JSN has been a beast for <strong className="glow-green">DD</strong> and he got the nice boost from Gainwell, that
        was a good pickup. Kittle last night almost pushed him over the top but definitely sealed the H2H win for him.
      </p>
      <p>
        -<strong className="glow-green">JD</strong> had another good week and his late season push continues. He did this
        with Chase being suspended so he’s still looking pretty good. At this point{" "}
        <strong className="glow-green">JD</strong> is basically playing fantasy football on “hard mode” and still winning,
        while the rest of us trying to take his spot are circle jerking onto doritos without yellow number 5. 
      </p>

      {/* {week-12-loop-3.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif3}
          alt="week-12-loop-3"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <h3>
        <strong className="glow-green">3rd High Score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Debo</strong> (144) defeats{" "}
        <strong className="glow-green">Mish</strong> (93){" "}
        <span>
          [<strong className="glow-green">Debo</strong>{" "}
          <Arrow dir="up" change="1" /> to #3 | <strong className="glow-green">Mish</strong> stays #10]
        </span>
      </h4>
      <p>
        -<strong className="glow-green">Debo</strong> did what he needed to do this week to stay in the top 6. He also made
        a good move picking up Wilson with Jacobs being out. He had a solid shot at top score this week Monday night but Tet
        McMillan only caught two of his 7 targets. You still got 2 wins so quit your bitchin.
      </p>
      <p>
        -<strong className="glow-green">Mish</strong> dropped his 4th loss in a row and he is just sad.{" "}
        <strong className="glow-green">Mish’s</strong> season is basically a slow-motion car crash where the driver is
        screaming “fuuuuuuuuuuuuuuuuuuuuuuuuuuu” while the steering wheel isn’t even attached to anything.
      </p>

      {/* {week-12-loop-4.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif4}
          alt="week-12-loop-4"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <h3>
        <strong className="glow-green">4th High Score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Fischer</strong> (138) defeats{" "}
        <strong className="glow-green">Mark</strong> (129){" "}
        <span>
          [<strong className="glow-green">Fischer</strong> stays #2 | <strong className="glow-green">Mark</strong> stays
          #8]
        </span>
      </h4>
      <p>
        -<strong className="glow-green">Fischer</strong> also had a shot at top score this week but Purdy’s 3 interceptions
        last night fucked that plan right in the ass. He also left some points on the bench. But again, nothing too much to
        complain about here, 2 wins and barring tragedy pretty much guaranteed to make the playoffs.
      </p>
      <p>
        -<strong className="glow-green">Mark</strong> has had a rough few weeks losing 6 in a row at the worst possible
        time. And he just missed top 6 by 1 point this week. The goose-egg from Addison and the flailing Vikings offense
        didn’t help one bit. At this point <strong className="glow-green">Mark's</strong> season arc went from “title
        contender” to three meerkats jerking each other off in a gas station bathroom. 
      </p>

      {/* {week-12-loop-5.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif5}
          alt="week-12-loop-5"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <h3>
        <strong className="glow-green">6th highest score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Welsch</strong> (130) defeats{" "}
        <strong className="glow-green">Gus</strong> (101){" "}
        <span>
          [<strong className="glow-green">Welsch</strong>{" "}
          <Arrow dir="up" change="2" /> to #7 | <strong className="glow-green">Gus</strong> stays #11]
        </span>
      </h4>
      <p>
        -Like I mentioned above, <strong className="glow-green">Welsch</strong> has been slowly creeping into relevance.
        There is a really good chance he WON’T have to wear a TuTu for a 3rd time and an outside chance of becoming a two
        time champ if he can keep it up. He was able to do this with some of his key players on BYE too, I just realized he
        has 3 Miami players, not sure that is much worse than 3 Bears but it’s working out much better for him than me.
      </p>
      <p>
        -<strong className="glow-green">Gus’s</strong> mid-season magic has faded and I think it might be over for him. He
        left some points on the bench but not sure it would have made much of a difference, I would check but I don’t want
        to math right now. At this point <strong className="glow-green">Gus</strong> is basically the fantasy version of a
        horror movie sequel: technically still going, but everybody knows how it ends.
      </p>

      {/* {week-12-loop-6.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif6}
          alt="week-12-loop-6"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <h3>
        <strong className="glow-green">Barely Worth Mentioning Matchup of the Week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Marcello</strong> (75) defeats{" "}
        <strong className="glow-green">Shaw-Balls</strong> (34){" "}
        <span>
          [<strong className="glow-green">Marcello</strong> stays #1 |{" "}
          <strong className="glow-green">Shaw-Balls</strong> stays #12]
        </span>
      </h4>
      <p>
        -I just can’t with this one. <strong className="glow-green">Shaw-Balls</strong> evil injury hex rubbed off on{" "}
        <strong className="glow-green">Marcello</strong>. <strong className="glow-green">Marcello</strong> already had 2
        key players out and then lost his backup QB this week.{" "}
        <strong className="glow-green">Shaw-Balls</strong> had 4 zeros in his starting lineup, and 7 zeros on his bench,
        yes there are 7 bench spots.
      </p>
      <p>
        <strong className="glow-green">Marcello</strong> at least stayed on the throne,{" "}
        <strong className="glow-green">Shaw-Balls</strong> just keeps digging toward whatever cursed basement is under the
        actual basement.
      </p>

      {/* {week-12-loop-7.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif7}
          alt="week-12-loop-7"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>

      <h3>
        <strong className="glow-green">Week 12 Matchups</strong>
      </h3>

      <h4>
        <strong className="glow-green">Mish</strong> Vs. <strong className="glow-green">Mark</strong>
      </h4>
      <p>
        Relevant matchup for both. Two wins keeps <strong className="glow-green">Mark</strong>&apos;s playoff hopes alive.
        Luckily <strong className="glow-green">JD</strong> and <strong className="glow-green">Welsch</strong> are playing
        each other this week, so that helps <strong className="glow-green">Mark</strong> either way because at least one of
        them will get a loss or two. Two wins makes <strong className="glow-green">Mish’s</strong> playoff hopes akin to a
        rusty sharp spoon digging out my own appendix hoping it doesn’t kill me.
      </p>

      <h4>
        <strong className="glow-green">McCool</strong> Vs. <strong className="glow-green">Gus</strong>
      </h4>
      <p>
        Relevant matchup for <strong className="glow-green">McCool</strong> and one last hope for{" "}
        <strong className="glow-green">Gus</strong> (see spoon scenario above). Two wins for{" "}
        <strong className="glow-green">McCool</strong> and losses by <strong className="glow-green">Welsch</strong> and{" "}
        <strong className="glow-green">Mark</strong> would go a long way.
      </p>

      <h4>
        <strong className="glow-green">DD</strong> Vs. <strong className="glow-green">Marcello</strong>
      </h4>
      <p>
        Relevant matchup for <strong className="glow-green">DD</strong>.{" "}
        <strong className="glow-green">Marcello</strong> is like the honey-badger, he don’t give a fuck. Though there is a
        scenario where he loses his 1st round playoff bye position but he has clinched a playoff spot at least.{" "}
        <strong className="glow-green">DD</strong> needs at least one win to stay relevant here. Losses by{" "}
        <strong className="glow-green">Fischer</strong>, <strong className="glow-green">Debo</strong>,{" "}
        <strong className="glow-green">Champ-Balls</strong> would also be helpful for him.
      </p>

      <h4>
        <strong className="glow-green">Shaw-Balls</strong> Vs.{" "}
        <strong className="glow-green">Fischer</strong>
      </h4>
      <p>
        Relevant matchup for <strong className="glow-green">Fischer</strong>,{" "}
        <strong className="glow-green">Debo</strong>, <strong className="glow-green">Champ-Balls</strong>, and{" "}
        <strong className="glow-green">DD</strong>. 3 of them are really hoping{" "}
        <strong className="glow-green">Shaw-Balls</strong> tries this week. A win by him over{" "}
        <strong className="glow-green">Fischer</strong> would be really helpful for them.{" "}
        <strong className="glow-green">Fischer</strong> is hoping for the opposite.
      </p>

      <h4>
        <strong className="glow-green">JD</strong> Vs. <strong className="glow-green">Welsch</strong>
      </h4>
      <p>
        Probably THE most relevant matchup. Whoever wins here increases their chances of making the playoffs by a lot.{" "}
        <strong className="glow-green">McCool</strong> and <strong className="glow-green">Mish</strong> have slightly
        better chances of making the playoffs because of this matchup as well.
      </p>

      <h4>
        <strong className="glow-green">Champ-Balls</strong> Vs.{" "}
        <strong className="glow-green">Debo</strong>
      </h4>
      <p>
        Another relevant matchup. One of these two risk getting bounced out of top 6 in standings this week. This is good
        news for <strong className="glow-green">Fischer</strong> and{" "}
        <strong className="glow-green">DD</strong>. All four of these mopes are grasping on to their playoff position but
        all four also have a shot at a 1st round bye.
      </p>

      {/* ChatGPT outro */}
      <p>
        Good luck everybody and Godspeed. 

        <strong className="glow-green">-Mish Out!</strong>
      </p>

      <p className="signoff">
        -<strong className="glow-green">Mish Out! Literally.</strong> 
      </p>

      {/* {week-12-loop-8.gif} and {week-12-loop-9.gif} */}
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif8}
          alt="week-12-loop-8"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>
      <div
        style={{
          textAlign: "center",
          margin: "1.25rem 0",
        }}
      >
        <img
          src={w12gif9}
          alt="week-12-loop-9"
          style={{ maxWidth: "100%", borderRadius: "8px", display: "inline-block" }}
        />
      </div>
    </article>
  );
}
function Recap2025Week13() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 13 writeup</h2>

      <p>
        Only 1 more week until playoffs! There are still a few people left on the bubble, 7 to be exact.
      </p>

      {/* {week-13-loop-1.gif} */}
      <Gif src={w13gif1} alt="Week 13 loop 1" />

      {/* WEEK 12 -> WEEK 13 MOVEMENT TABLE */}
      <h3>📊 Week 12 → Week 13 Standings Movement</h3>
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 12 Rank</th>
              <th>Week 13 Rank</th>
              <th>Movement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong className="glow-green">Marcello</strong></td>
              <td>1</td>
              <td>1</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Fischer</strong></td>
              <td>2</td>
              <td>2</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">JD</strong></td>
              <td>6</td>
              <td>3</td>
              <td><Arrow dir="up" change="3" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Debo</strong></td>
              <td>3</td>
              <td>4</td>
              <td><Arrow dir="down" change="1" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">DD</strong></td>
              <td>5</td>
              <td>5</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Champ-Balls</strong></td>
              <td>4</td>
              <td>6</td>
              <td><Arrow dir="down" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Welsch</strong></td>
              <td>7</td>
              <td>9</td>
              <td><Arrow dir="down" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Mark</strong></td>
              <td>8</td>
              <td>8</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">McCool</strong></td>
              <td>9</td>
              <td>7</td>
              <td><Arrow dir="up" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Mish</strong></td>
              <td>10</td>
              <td>10</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Gus</strong></td>
              <td>11</td>
              <td>11</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Shaw-Balls</strong></td>
              <td>12</td>
              <td>12</td>
              <td>–</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* HIGH SCORE OF THE WEEK */}
      <h3><strong className="glow-green">High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">JD</strong> (147){" "}
        <Arrow dir="up" change="3" /> defeats{" "}
        <strong className="glow-green">Matt</strong> (94){" "}
        <Arrow dir="down" change="2" />.
      </h4>
      <p>
        Huge win for <strong className="glow-green">JD</strong> catapulting him all the way up to 3rd place. Welsch
        got knocked down a couple of pegs, still a shot at the playoffs.
      </p>

      {/* {week-13-loop-2.gif} */}
      <Gif src={w13gif2} alt="Week 13 loop 2" />

      {/* 2ND HIGH SCORE */}
      <h3><strong className="glow-green">2nd High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">McCool</strong> (139){" "}
        <Arrow dir="up" change="2" /> defeats{" "}
        <strong className="glow-green">Gus</strong> (100){" "}
        {/* no movement for Gus */}
      </h4>
      <p>
        <strong className="glow-green">McCool</strong> also jumped up a couple of spots, he is sitting pretty at 7th,
        one more good week and he should be good to go for the post season.{" "}
        <strong className="glow-green">Gus</strong>, nope.
      </p>

      {/* {week-13-loop-3.gif} */}
      <Gif src={w13gif3} alt="Week 13 loop 3" />

      {/* 3RD & 6TH HIGH SCORE */}
      <h3><strong className="glow-green">3rd and 6th High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">Fischer</strong> (138) defeats{" "}
        <strong className="glow-green">Shaw-Balls</strong> (115)
      </h4>
      <p>
        <strong className="glow-green">Fischer</strong> secured himself a playoff spot and has a good chance at a 1st
        round bye. <strong className="glow-green">Shaw-Balls</strong> tried this week and over tripled his score from
        last week. He edged <strong className="glow-green">Debo</strong> out of a top 6 score by less than a point.
      </p>

      {/* {week-13-loop-4.gif} */}
      <Gif src={w13gif4} alt="Week 13 loop 4" />

      {/* 4TH HIGH SCORE */}
      <h3><strong className="glow-green">4th High Score of the week</strong></h3>
      <h4>
        <strong className="glow-green">Marcello</strong> (133) defeats{" "}
        <strong className="glow-green">DD</strong> (94)
      </h4>
      <p>
        <strong className="glow-green">Marcello</strong> secured a 1st round bye with these two wins.{" "}
        <strong className="glow-green">DD</strong> lost two but is still at 5th place.
      </p>

      {/* {week-13-loop-5.gif} */}
      <Gif src={w13gif5} alt="Week 13 loop 5" />

      {/* 5TH HIGH SCORE */}
      <h3><strong className="glow-green">5th highest score of the week</strong></h3>
      <h4>
        <strong className="glow-green">Mark</strong> (132) defeats{" "}
        <strong className="glow-green">Mish</strong> (90)
      </h4>
      <p>
        <strong className="glow-green">Mark</strong> got it done and kept his chances at the playoffs alive.{" "}
        <strong className="glow-green">Mish</strong> got the lowest score of the week.
      </p>

      {/* {week-13-loop-6.gif} */}
      <Gif src={w13gif6} alt="Week 13 loop 6" />

      {/* BARELY WORTH MENTIONING */}
      <h3><strong className="glow-green">Barely Worth Mentioning Matchup of the Week</strong></h3>
      <h4>
        <strong className="glow-green">Debo</strong> (115) defeats{" "}
        <strong className="glow-green">Champ-Balls</strong> (94)
      </h4>
      <p>
        <strong className="glow-green">Debo</strong> gets the one win so not a completely disastrous week for him.{" "}
        <strong className="glow-green">Champ-Balls</strong> dropped to sixth.
      </p>

      {/* {week-13-loop-7.gif} */}
      <Gif src={w13gif7} alt="Week 13 loop 7" />

      <h3><strong className="glow-green">Week 14 Matchups and Implications</strong></h3>

      {/* MATCHUP: Shaw-Balls vs Mish */}
      <h4>
        <strong className="glow-green">Shaw-Balls</strong> vs.{" "}
        <strong className="glow-green">Mish</strong>
      </h4>
      <p>
        This matchup matters about as much as Lane Kiffin&apos;s choice between southern blondes.
      </p>

      {/* MATCHUP: McCool vs Debo */}
      <h4>
        <strong className="glow-green">McCool</strong> vs.{" "}
        <strong className="glow-green">Debo</strong>
      </h4>
      <p>
        Major matchup here. <strong className="glow-green">McCool</strong> has the point advantage but is two games
        behind <strong className="glow-green">Debo</strong>. Do or die time for{" "}
        <strong className="glow-green">McCool</strong>.{" "}
        <strong className="glow-green">Debo</strong> just needs one win to secure a playoff spot.
      </p>

      {/* MATCHUP: JD vs Gus */}
      <h4>
        <strong className="glow-green">JD</strong> vs.{" "}
        <strong className="glow-green">Gus</strong>
      </h4>
      <p>
        Doesn&apos;t matter for <strong className="glow-green">Gus</strong> but just 1 win for{" "}
        <strong className="glow-green">JD</strong> secures him a playoff spot.
      </p>

      {/* MATCHUP: Matt vs Marcello */}
      <h4>
        <strong className="glow-green">Matt</strong> vs.{" "}
        <strong className="glow-green">Marcello</strong>
      </h4>
      <p>
        Doesn&apos;t matter for <strong className="glow-green">Marcello</strong>, he could bench his whole team and
        still have a 1st round bye secured. If <strong className="glow-green">Matt</strong> gets two wins and scores
        close to 200 pts he might have a chance at the 6th seed.
      </p>

      {/* MATCHUP: Mark vs Champ-Balls */}
      <h4>
        <strong className="glow-green">Mark</strong> vs.{" "}
        <strong className="glow-green">Champ-Balls</strong>
      </h4>
      <p>
        Big matchup here. Two wins for <strong className="glow-green">Mark</strong> and a loss by{" "}
        <strong className="glow-green">McCool</strong> and <strong className="glow-green">Mark</strong> should be in.{" "}
        <strong className="glow-green">Champ-Balls</strong> could probably get by with 1 win and a{" "}
        <strong className="glow-green">McCool</strong> loss but needs 2 wins to be safe.
      </p>

      {/* MATCHUP: Fischer vs DD */}
      <h4>
        <strong className="glow-green">Fischer</strong> vs.{" "}
        <strong className="glow-green">DD</strong>
      </h4>
      <p>
        The only thing <strong className="glow-green">Fischer</strong> is fighting for is a first round bye, playoffs
        are locked in. <strong className="glow-green">DD</strong> is firmly on the bubble and has a points
        disadvantage. He needs a win and <strong className="glow-green">McCool</strong>,{" "}
        <strong className="glow-green">Mark</strong>, and/or{" "}
        <strong className="glow-green">Champ-Balls</strong> to lose.
      </p>

      {/* OUTRO */}
      <p>
        So that&apos;s where we&apos;re at: a dozen grown men about to let Week 14 decide whether they&apos;re
        playoff legends or glitter-smeared unicorn victims. 
      </p>
      <p>
        If you&apos;re on the bubble and still &quot;feeling good&quot; about your team, you either haven&apos;t
        looked at your roster, or you&apos;re already three bourbons deep. Set your lineups, sacrifice your least favorite pet to the Laser Shark, and
        mentally prepare to be emotionally waterboarded by RedZone one last time.
      </p>

      <p>
        — <strong className="glow-green">Mish Out!</strong>
      </p>

      {/* {week-13-loop-8.gif} */}
      <Gif src={w13gif8} alt="Week 13 loop 8" />
      {/* {week-13-loop-9.gif} */}
      <Gif src={w13gif9} alt="Week 13 loop 9" />
    </article>
  );
}

/** ---- 2025 WEEK 14 CONTENT ---- */
function Recap2025Week14() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 14 writeup</h2>

      {/* {week-14-loop-1.gif} (i’ll ad a cignetti gif here) */}
      <Gif src={w14gif1} alt="Week 14 opener" />
            {/* {week-14-sad.mp4} */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="recap-media"
      >
        <source src={w14Sad} type="video/mp4" />
      </video>

      <p>
        Playoffs are here! Playoffs are here! There are a few excited people reading this right now, and a few people sadder than a donkey
        that wasn’t invited to the South American donkey show.
      </p>
{/* {week-14-loop-2.gif} */}
      <Gif src={w14gif2} alt="Week 14 standings loop" />
      {/* Extra harsh/edgy intro beat */}
      <p>
        Half this league is sharpening playoff knives, the other half is standing in the shower fully clothed, wondering
        how the hell they lost to a team starting three guys with turf toe and emotional baggage. If you&apos;re reading this
        and smiling, congrats — you&apos;re the problem. If you&apos;re reading this and furious, congrats — you&apos;re in the{" "}
        Tutu danger zone.
      </p>

      

      <p><strong className="glow-green">Here are our current rankings after the nail biter of a week 14.</strong></p>

      {/* Week 13 → Week 14 comparison table */}
      <div className="standings-movement-table">
        <table>
          <thead>
            <tr>
              <th>Manager</th>
              <th>Week 13 Rank</th>
              <th>Week 14 Rank</th>
              <th>Movement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong className="glow-green">Marcello</strong></td>
              <td>1</td>
              <td>1</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Fischer</strong></td>
              <td>2</td>
              <td>2</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">JD</strong></td>
              <td>3</td>
              <td>3</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Champ-Balls</strong></td>
              <td>6</td>
              <td>4</td>
              <td><Arrow dir="up" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Debo</strong></td>
              <td>4</td>
              <td>5</td>
              <td><Arrow dir="down" change="1" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Mark</strong></td>
              <td>8</td>
              <td>6</td>
              <td><Arrow dir="up" change="2" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">McCool</strong></td>
              <td>7</td>
              <td>7</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Welsch</strong></td>
              <td>9</td>
              <td>8</td>
              <td><Arrow dir="up" change="1" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">DD</strong></td>
              <td>5</td>
              <td>9</td>
              <td><Arrow dir="down" change="4" /></td>
            </tr>
            <tr>
              <td><strong className="glow-green">Mish</strong></td>
              <td>10</td>
              <td>10</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Gus</strong></td>
              <td>11</td>
              <td>11</td>
              <td>–</td>
            </tr>
            <tr>
              <td><strong className="glow-green">Shaw-Balls</strong></td>
              <td>12</td>
              <td>12</td>
              <td>–</td>
            </tr>
          </tbody>
        </table>
      </div>


      <p>
        The Championship Bracket is all set and should be updated in yahoo, LET ME KNOW if you see any mistakes!
      </p>

    {/* WEEK 14 GIF 3 – FULL WIDTH */}
<img
  src={w14gif3}
  alt="Week 14 GIF 3"
  className="recap-media recap-media-full"
/>



      {/* Highest & 3rd highest */}
      <h3>
        <strong className="glow-green">Highest and 3rd Highest Score of the Week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Champ-Balls</strong> (157) defeats{" "}
        <strong className="glow-green">Mark</strong> (143.24){" "}
        <span>
          <strong className="glow-green">Champ-Balls</strong>{" "}
          <Arrow dir="up" change="2" /> |{" "}
          <strong className="glow-green">Mark</strong>{" "}
          <Arrow dir="up" change="2" />
        </span>
      </h4>
      <p>
        This cemented <strong className="glow-green">Champ-Balls</strong> a spot in the playoffs and he’ll be matched up
        against <strong className="glow-green">Debo</strong> in the first round.{" "}
        <strong className="glow-green">Mark</strong> was able to get in to the playoffs with the one top 6 score win,
        losses by <strong className="glow-green">McCool</strong> and <strong className="glow-green">DD</strong>, and a
        point advantage. That’s one way to do it! He’ll match up against{" "}
        <strong className="glow-green">JD</strong>.
      </p>

      {/* {week-14-loop-4.gif} */}
      <Gif src={w14gif4} alt="Week 14 high score loop" />

      {/* 2nd high score */}
      <h3>
        <strong className="glow-green">2nd High Score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">Fischer</strong> (146) defeats{" "}
        <strong className="glow-green">DD</strong> (107){" "}
        <span>
          <strong className="glow-green">Fischer</strong> – |{" "}
          <strong className="glow-green">DD</strong>{" "}
          <Arrow dir="down" change="4" />
        </span>
      </h4>
      <p>
        This cemented <strong className="glow-green">Fischer</strong> at the #2 spot and gave him a first round bye. He’s
        been strong most of the year with a rough stretch but he pulled it all back together. The whole season{" "}
        <strong className="glow-green">DD</strong> was in the top 6 with the exception of 2 weeks, well you can add a 3rd
        week to that total because he dropped from 5th all the way to 9th. His two losses plus{" "}
        <strong className="glow-green">Mark&apos;s</strong> win knocked him out of the playoffs because of a close to a
        140 point disadvantage. What’s even worse, he dropped so far he is now in the running for the Tutu. Bye{" "}
        <strong className="glow-green">DD</strong>. Right in the nut sack.
      </p>

      {/* {week-14-nut.mp4} */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="recap-media"
      >
        <source src={w14Nut} type="video/mp4" />
      </video>

      {/* 4th high score */}
      <h3>
        <strong className="glow-green">4th High Score of the Week</strong>
      </h3>
      <h4>
       <strong className="glow-green"> Welsch </strong>(133) defeats <strong className="glow-green">Marcello</strong> (97){" "}
        <span>
         <strong className="glow-green"> Welsch</strong> <Arrow dir="up" change="1" /> |{" "}
          <strong className="glow-green">Marcello</strong> –
        </span>
      </h4>
      <p>
        <strong className="glow-green">Welsch </strong>did everything he could to make it into the playoffs with 2 wins this week, almost did it too, he lost out
        by 73pts against <strong className="glow-green">Mark</strong>. Silver lining, he doesn’t have to play for the
        TuTu. <strong className="glow-green">Marcello</strong> got 2 losses but still firmly at the #1 spot with a first
        round bye. His team has been solid but man, when it’s bad, it’s bad. Hopefully the week off will do him good.
        Either way, bye <strong className="glow-green">Welsch.</strong>
      </p>

      {/* {week-14-L.mp4} */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="recap-media"
      >
        <source src={w14L} type="video/mp4" />
      </video>

      {/* 5th & 6th high score */}
      <h3>
        <strong className="glow-green">5th and 6th High Score of the week</strong>
      </h3>
      <h4>
        <strong className="glow-green">JD</strong> (122) defeats{" "}
        <strong className="glow-green">Gus</strong> (112){" "}
        <span>
          <strong className="glow-green">JD</strong> – |{" "}
          <strong className="glow-green">Gus</strong> –
        </span>
      </h4>
      <p>
        <strong className="glow-green">JD</strong> found his way into the top 6 a few weeks ago and has decided he wants
        to stay. He is solidly in 3rd place and will match up against{" "}
        <strong className="glow-green">Mark</strong> in the 1st round. Somehow along the way he ended up with the 2nd most
        points. <strong className="glow-green">Gus</strong> is also in the running for the TuTu and will match up against{" "}
        <strong className="glow-green">Mish</strong>. He was out awhile ago but lets make it official, bye{" "}
        <strong className="glow-green">Gus</strong>.
      </p>

      {/* {week-14-slam.mp4} */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="recap-media"
      >
        <source src={w14Slam} type="video/mp4" />
      </video>

      {/* Barely worth mentioning v1 */}
      <h3>
        <strong className="glow-green">Barely Worth Mentioning Matchup of the Week Version 1</strong>
      </h3>
      <h4>
        <strong className="glow-green">McCool</strong> (106) defeats{" "}
        <strong className="glow-green">Debo</strong> (85){" "}
        <span>
          <strong className="glow-green">McCool</strong> – |{" "}
          <strong className="glow-green">Debo</strong>{" "}
          <Arrow dir="down" change="1" />
        </span>
      </h4>
      <p>
        Another nut cruncher. <strong className="glow-green">McCool</strong> got the head to head win but failed to make
        it in the top 6 in scoring, so he missed out on the playoffs by 31pts because of{" "}
        <strong className="glow-green">Mark&apos;s</strong> point advantage.{" "}
        <strong className="glow-green">Debo</strong> is really thankful for this by the way, if{" "}
        <strong className="glow-green">McCool</strong> would have gotten 2 wins this week{" "}
        <strong className="glow-green">Debo</strong> would be OUT of the playoffs. I think{" "}
        <strong className="glow-green">Debo</strong> owes you a beer{" "}
        <strong className="glow-green">McCool</strong>. Until then, bye{" "}
        <strong className="glow-green">McCool</strong>.
      </p>

      {/* {week-14-punt.mp4} */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="recap-media"
      >
        <source src={w14Punt} type="video/mp4" />
      </video>

      {/* Barely worth mentioning v2 */}
      <h3>
        <strong className="glow-green">Barely Worth Mentioning Matchup of the Week Version 2</strong>
      </h3>
      <h4>
        <strong className="glow-green">Mish</strong> (96) defeats{" "}
        <strong className="glow-green">Shaw-Balls</strong> (84){" "}
        <span>
          <strong className="glow-green">Mish</strong> – |{" "}
          <strong className="glow-green">Shaw-Balls</strong> –
        </span>
      </h4>
      <p>
        I didn’t really look, but I am pretty sure I made terrible lineup decisions and 3 of{" "}
        <strong className="glow-green">Shaw-Balls</strong> starting lineup players had infected toes amputated during
        their games, or a hammy/shoulder/knee/ankle, whatever the flavor of the week for his team was. Bye{" "}
        <strong className="glow-green">Mish</strong>, Bye{" "}
        <strong className="glow-green">Shaw-Balls</strong>.
      </p>

      {/* {week-14-tackle.mp4} */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="recap-media"
      >
        <source src={w14Tackle} type="video/mp4" />
      </video>

      <h3>
        <strong className="glow-green">Here is how the TuTu Bracket is looking:</strong>
      </h3>
      
{/* WEEK 14 GIF 7 – FULL WIDTH */}
<img
  src={w14gif7}
  alt="Week 14 GIF 7"
  className="recap-media recap-media-full"
/>


      {/* (ChatGPT: Write funny outro here based on above information) */}
      <p>
        So there it is: the pretty kids at the top polishing their bye weeks, and the degenerates at the bottom getting
        fitted for tulle and glitter. <strong className="glow-green">Marcello</strong> and{" "}
        <strong className="glow-green">Fischer</strong> get to sit on their smug little thrones while{" "}
        <strong className="glow-green">Mish</strong>, <strong className="glow-green">Gus</strong>,{" "}
        <strong className="glow-green">DD</strong> and <strong className="glow-green">Shaw-Balls</strong> are one bad week away from starring in the{" "}
        &quot;please don&apos;t let my kids see this&quot; Tutu slideshow.
      </p>
   
      <p>
        If you made the playoffs, congrats, you’re now officially on upset alert. If you’re in the Tutu bracket, don’t
        worry — your shame will live forever on the website, group chat, and probably in at least one Christmas card.
      </p>

      <p>– <strong className="glow-green">Mish Out!</strong></p>

      {/* {week-14-loop-5.gif} (nut shot) */}
      <Gif src={w14gif5} alt="Week 14 nut shot loop" />

      {/* {week-14-loop-6.gif} (champ banner) */}
      <Gif src={w14gif6} alt="Week 14 champ banner loop" />

      {/* {week-14-tutu.png} (loser banner) */}
      <div style={{ display: "flex", justifyContent: "center", margin: "1.25rem 0" }}>
        <img
          src={w14Tutu}
          alt="Week 14 TuTu loser bracket banner"
          className="recap-media"
          style={{ maxWidth: "720px", width: "100%", height: "auto" }}
        />
      </div>
    </article>
  );
}

const Recap2025Week15 = () => {
  return (
    <div className="weekly-recap">
      <p>
        Holy hell fellas that was some shit right there, week 15 did not
        disappoint. Here is the championship bracket:
      </p>

     <div className="recap-video-wrapper recap-video-wrapper-full">
  <video
    src={week15Champ}
    className="recap-video recap-video-full"
    autoPlay
    loop
    muted
    playsInline
  />
</div>


      <h2 className="glow-green">
        <strong>Highest Score of the Week</strong>
      </h2>

      <p>
        <strong className="glow-green">Fischer</strong> got a whopping 182
        pointless points as he had a bye this week. He still gets paid though.
        Will probably score 110 this week hahahahahahahaha.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop1} alt="Week 15 loop 1" className="recap-gif" />
      </div>

      <p>
        <strong className="glow-green">Marcello</strong> also had a great week
        with 169 points, also pointless because of his bye and will also likely
        be disappointed this week. Especially since he is playing{" "}
        <strong className="glow-green">Champ-Balls</strong>, a notorious spoiler
        for hopes and dreams.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop2} alt="Week 15 loop 2" className="recap-gif" />
      </div>

      <p>
        Everyone that did play in the first round had some nail-biters, or
        pillow biters depending on how you look at it.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop3} alt="Week 15 loop 3" className="recap-gif" />
      </div>

      <h2 className="glow-green">
        <strong>4th and 5th Seed Matchup. </strong>
        <strong className="glow-green">Debo</strong> 118 vs.{" "}
        <strong className="glow-green">Champ-Balls</strong> 122
      </h2>

      <p>
        <strong className="glow-green">Debo</strong> had a small lead going into
        Monday night. He needed{" "}
        <strong className="glow-green">Champ-Balls</strong> tight end to score
        his projected points or worse. What did that mudda fudda do? He scored a
        14yd tuddy run in the 4th quarter. Prior to that he had 2 receptions for
        12 yards. Dat sum shit. Mahomes tearing his ACL didn’t help{" "}
        <strong className="glow-green">Debo</strong> either. Though the fact
        that <strong className="glow-green">Debo</strong> couldn’t win despite{" "}
        <strong className="glow-green">Champ-Balls</strong> starting a WR that
        was announced as inactive prior to the game just shows{" "}
        <strong className="glow-green">Champ-Balls</strong> mercy in putting him
        out of his misery. Nice season{" "}
        <strong className="glow-green">Debo</strong> but as Socrates once
        said….
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop4} alt="Week 15 loop 4" className="recap-gif" />
      </div>

      <h2 className="glow-green">
        <strong>3rd and 6th Seed Matchup. </strong>
        <strong className="glow-green">JD</strong> 121 vs{" "}
        <strong className="glow-green">Mark</strong> 128
      </h2>

      <p>
        <strong className="glow-green">JD’s</strong> hopes and dreams were
        crushed Sunday night. By then{" "}
        <strong className="glow-green">JD</strong> was only alive because of T
        Henderson and J Chase and yes, his kicker, we’ll come back to this
        later. <strong className="glow-green">Mark’s</strong> team was balanced
        and he got decent enough production from everyone to make it through,
        3rd highest point total in the Championship bracket.{" "}
        <strong className="glow-green">JD</strong> was texting me bitching about{" "}
        <strong className="glow-green">Mark’s</strong> kicker outscoring Dak
        Sunday night and then went into full on melt down mode, I thought he
        might fly out to Dallas and let Dak know how much of widdle bitch he
        was. <strong className="glow-green">JD</strong> forgot to mention his own
        kicker got 18 points.{" "}
        <strong className="glow-green">JD’s</strong> team was fun to watch this
        year, great cum back story just like his championship year, but any way,
        buh bye cowboy.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop5} alt="Week 15 loop 5" className="recap-gif" />
      </div>

      <h2 className="glow-green">
        <strong>Round 2 matchups:</strong>
      </h2>

      <h3 className="glow-green">
        <strong>Gay Texas Cowboy Rematch</strong>
      </h3>

      <p>
        That’s right folks, this a rematch of last year’s championship between{" "}
        <strong className="glow-green">Marcello</strong> and{" "}
        <strong className="glow-green">Champ-Balls</strong>. They also met up in
        week 9 this year and <strong className="glow-green">Marcello</strong>{" "}
        won 133-121. I will be in Dallas with these two jabronis this weekend
        when they are going head to head, I hope it doesn’t get awkward, I also
        hope they aren’t wearing ass-less chaps. The obvious favorite here is{" "}
        <strong className="glow-green">Marcello</strong> but it’s been a weird
        year. His team usually does amazing but when it doesn’t it REALLY
        doesn’t. <strong className="glow-green">Champ-Balls</strong> season theme
        is barely eeking out wins week to week and doing just enough to piss his
        opponents off. If I was{" "}
        <strong className="glow-green">Marcello</strong>, I would be scared
        shit-less, with the ass-less chaps though at least the mess will be
        minimal.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop6} alt="Week 15 loop 6" className="recap-gif" />
      </div>

      <h3 className="glow-green">
        <strong>Rookie vs. Veteran Matchup.</strong>
      </h3>

      <p>
        <strong className="glow-green">Mark</strong> came out of last week
        smelling like roses but now he is matched up against the league point
        leader and 1st rounds high score…guy…person…I forgot{" "}
        <strong className="glow-green">Fischer’s</strong> pronouns, my bad.
        Again, <strong className="glow-green">Fischer</strong> is the obvious
        favorite here but I’ve seen some crazy things. Undefeated teams losing
        their first playoff matchup, 6th seeds having their best game of the
        year, anything can happen. Both teams are healthy without an injury in
        sight. I love <strong className="glow-green">Fischer</strong> like a
        brother but man if he wins his rookie season I know I will never hear
        the end of it, c’mon <strong className="glow-green">Mark</strong>, don’t
        let a rookie win man!
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop7} alt="Week 15 loop 7" className="recap-gif" />
      </div>

      <h2 className="glow-green">
        <strong>TUTU BRACKET</strong>
      </h2>

   <div className="recap-video-wrapper recap-video-wrapper-full">
  <video
    src={week15Tutu}
    className="recap-video recap-video-full"
    autoPlay
    loop
    muted
    playsInline
  />
</div>

      <p>
        This might be even more exciting than the above. In less than a week{" "}
        <strong className="glow-green">Shaw-Balls</strong> or{" "}
        <strong className="glow-green">Gus</strong> will be tasked with wearing
        a TuTu for our enjoyment, for most of us anyway. But for{" "}
        <strong className="glow-green">Mark</strong> it is so much more, he has an unhealthy obsession with
        the photos, I think he has a collage of the past losers in his basement
        bathroom.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop8} alt="Week 15 loop 8" className="recap-gif" />
      </div>

      <p>
        <strong className="glow-green">Mish</strong> played{" "}
        <strong className="glow-green">Gus</strong> in the 1st round and barely
        eeked out an 11 point win and is marked safe from TuTu. Both of us had
        some problems but Burrow only scoring 8 points for{" "}
        <strong className="glow-green">Gus</strong> sealing the deal. Burrow said
        after the game there wasn’t a team in the NFL (even the Colts) that
        would have won that day if he was their quarterback, well,{" "}
        <strong className="glow-green">Gus</strong> concurs.
      </p>

      <p>
        <strong className="glow-green">DD</strong> played{" "}
        <strong className="glow-green">Shaw-Balls</strong> and won by 40 points.
        This was <strong className="glow-green">DD’s</strong> best performance
        since week 12, but too little too late. He is now safe from a 2nd TuTu.
      </p>

      <p>
        <strong className="glow-green">Shaw-Balls</strong> is the heavy favorite
        for the TuTu but <strong className="glow-green">Gus</strong> juuuuust
        might throw the match on purpose. Not because of a bribe or anything
        like that but he really likes TuTu’s. If{" "}
        <strong className="glow-green">Gus</strong> picks up Rivers this week
        then we have our answer.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop9} alt="Week 15 loop 9" className="recap-gif" />
      </div>

      <p>
        Ok, going to be interesting to see how this all shakes out. My
        prediction, <strong className="glow-green">Marcello</strong> loses by 6
        maybe 7 points not because he has a worse team, but because{" "}
        <strong className="glow-green">Champ-Balls</strong> has some sort of
        voodoo magic. <strong className="glow-green">Fischer</strong> wins by 69
        points and <strong className="glow-green">Mark</strong> sniffs glue and
        passes out. <strong className="glow-green">Shaw-Balls</strong> somehow
        puts it all together and gets high score for the week, fulfilling{" "}
        <strong className="glow-green">Gus’s</strong> lifelong dream of sending
        TuTu photos to his friends.
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop10} alt="Week 15 loop 10" className="recap-gif" />
      </div>

      <p>
        -<strong className="glow-green">Mish Out!</strong>
      </p>

      <div className="recap-gif-wrapper">
        <img src={week15Loop11} alt="Week 15 loop 11" className="recap-gif" />
      </div>

      <div className="recap-gif-wrapper">
        <img src={week15Loop12} alt="Week 15 loop 12" className="recap-gif" />
      </div>

      <div className="recap-video-wrapper">
        <video
          src={week15TutuBanner}
          className="recap-video"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
    </div>
  );
};

// Big full-width video with audio + playback controls (user can pause/start)
function BigVideo({ src }) {
  return (
    <div
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
        marginTop: 18,
        marginBottom: 18,
      }}
    >
      <video
        src={src}
        controls
        playsInline
        preload="metadata"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />
    </div>
  );
}

// Brackets: full screen width, autoplay + loop, muted (no audio per your note)
function FullScreenBracketVideo({ src }) {
  return (
    <div
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
        marginTop: 18,
        marginBottom: 18,
      }}
    >
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        controls
        preload="metadata"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />
    </div>
  );
}

const Recap2025Week16 = () => {
  return (
    <div className="weekly-recap">
      <p>
        So week 16 is behind us and some pretty significant things happened. Let’s get into it. Videos have audio.
      </p>

      {/* (header-bold and green) */}
      <h2 className="glow-green" style={{ fontWeight: 900, marginTop: 18 }}>
        Highest Score of the Week
      </h2>

      {/* (header-names bold and green) */}
      <p>
        <strong className="glow-green">Fischer</strong> followed up his 182 pointless points last week with an even more
        impressive 198 points this week. That’s two weeks in a row with high score.{" "}
        <strong className="glow-green">Fischer</strong> is locked in and is starting to feel that Laser Shark energy.
      </p>

      <p>
        <strong className="glow-green">Mark</strong> blew it. But even if he had his best week{" "}
        <strong className="glow-green">Fischer</strong> still would have spanked him right on{" "}
        <strong className="glow-green">Mark’s</strong> man diaper as he likes to do.{" "}
        <strong className="glow-green">Fischer</strong> has managed to make it to the championship and is doing so in a dominant
        fashion.
      </p>

      {/* {week-17-fischer-mark.mp4} */}
      <BigVideo src={week17FischerMark} />

      {/* (header-names bold and green) */}
      <p>
        <strong className="glow-green">Marcello</strong> and <strong className="glow-green">Champ-Balls</strong> matchup was
        less impressive. <strong className="glow-green">Marcello</strong> had the lowest score of the week and{" "}
        <strong className="glow-green">Champ-Balls</strong> would have gotten beat by 6 other teams that probably didn’t even
        check their lineups.
      </p>

      <p>
        I was with <strong className="glow-green">Marcello</strong> at the Cowboys-Chargers game as he was cursing his Laser Sharks
        team (and Cowboy team) and lamenting on how <strong className="glow-green">Champ-Balls</strong> always seems to win. He
        carried this weight and sorrow as we went to <strong className="glow-green">Champ-Balls</strong> house after the game.
        When we got there, <strong className="glow-green">Champ-Balls</strong> greeted him with a smug grin and somehow said
        “suck my nuts” to <strong className="glow-green">Marcello</strong> without even saying a word. Neither were wearing
        ass-less chaps to my surprise. <strong className="glow-green">Marcello</strong> took his shot and when we got inside he
        attempted to steal the trophy. He knew he might not get another chance and this is how it all went down, more or less.
      </p>

      {/* {ryan-marcello-battle.mp4} */}
      <BigVideo src={ryanMarcelloBattle} />

      <p>It was weird, 2 out of 5 stars.</p>

      {/* {champ-brackett.mp4} */}
      <FullScreenBracketVideo src={champBrackett} />

      <p>
        The only thing left to write about is the “winner” of the season 10 LASER SHARK TUTU BRACKET!!! To no one’s surprise this
        prestigious honor belongs to <strong className="glow-green">Shaw-Balls</strong>. Send me your address and I’ll mail it to
        you. I would see if you could borrow <strong className="glow-green">DD’s</strong> personal TuTu. The only problem is, is if
        there were such a thing as a TuTu that looked homeless and just found out it contracted AIDS AND alopecia at the same time.
        If there ever was a TuTu that qualified, <strong className="glow-green">DD’s</strong> TuTu would qualify. I’ll send you a
        real nice one Clark.
      </p>

      {/* {tutu-bracket.mp4} */}
      <FullScreenBracketVideo src={tutuBracket} />

      <p>
        Here’s the new video with audio celebrating his win, old video first so you can see how much{" "}
        <strong className="glow-green">Shaw-Balls</strong> leveled up.
      </p>

      {/* {shaw-tutu.mp4} */}
      <BigVideo src={shawTutu} />

      <p>
        <strong className="glow-green">
          So that leaves Fischer and Champ-Balls going head to head for the Season 10 Laser Sharks Championship!
        </strong>
      </p>

      <p>
        On one side we have a seasoned veteran with 3 championships under his belt buckle, all with balls. He hasn’t seen a TuTu
        since his daughter’s dance recital 13 years ago. He is the one that has tormented us with the TuTu rule, he doesn’t just
        own this league, he humiliates it. Even with garbage, he finds a way to win and he’s caused quite a few of us to question
        our life’s decisions over the years. <strong className="glow-green">Champ-Balls</strong> doesn’t need to talk shit because
        he is the shit.
      </p>

      <p>
        On the other side we have <strong className="glow-green">Fischer</strong>, a Laser Sharks rookie.{" "}
        <strong className="glow-green">JD</strong> warned us after he joined to watch out, he said{" "}
        <strong className="glow-green">Fischer</strong> was a shark at this game. He’s confident, skilled, and non-traditionally
        handsome, not in a gay way, but ya, in a gay way, kind of. He is willing and able to talk shit at a moments notice. His
        love and passion for the game is no secret. Winning this wouldn’t just be a feather in his cap, it would be so much more
        than that. It would be what every IU fan in the country is feeling right now, pride and hope, hope that he can sit at the
        big boy table and impose his will.
      </p>

      <p>
        <strong className="glow-green">PREDICTION:</strong>
        <br />
        From all looks of things, just spending some time with <strong className="glow-green">Champ-Balls</strong>, he is not
        worried one bit. He knows his team sucks, he knows <strong className="glow-green">Fischers</strong> team is dominant in
        every aspect. <strong className="glow-green">Fischer</strong> has actual, real life, difficult and legitimate lineup
        decisions to make at most every position. He is The Ohio State of fantasy football. He is so used to winning at such a
        high level that it is not hoped for, it is expected. <strong className="glow-green">Champ-Balls</strong> you say, well who
        is he? Well he is IU last year. He knows what it takes to win and given the opportunity, he will. He knows how take a
        group of mis-fits and turn them into power-house that even <strong className="glow-green">Fischer</strong> can’t help but
        be a little scared of. <strong className="glow-green">Fischer</strong> has only seen this year, bro don’t know, he don’t
        know that this turned from a fluke to a trend many years ago.
      </p>

      <p>So who am I picking to win?</p>

      {/* {week-17-loop-1.gif} */}
      <img
        src={week17Loop1}
        alt="week-17-loop-1"
        style={{ width: "100%", height: "auto", display: "block", margin: "18px 0", borderRadius: 12 }}
      />

      <p>
        Sorry <strong className="glow-green">Fischer</strong>, I know that stings and you wanted to be IU. You never told me, but
        I know. Suck on <strong className="glow-green">Champ-balls</strong> rookie!!!!
      </p>

      {/* {week-17-loop-2.gif} */}
      <img
        src={week17Loop2}
        alt="week-17-loop-2"
        style={{ width: "100%", height: "auto", display: "block", margin: "18px 0", borderRadius: 12 }}
      />

      <p>
        The therapist suggested I at least add this when I said I am not changing a damn thing:{" "}
        <strong className="glow-green">Fischer</strong>, I am grateful you are a part of my league, thank you for joining and
        taking it seriously with your effort. You matter. But also:
      </p>

      {/* {week-17-loop-3.gif} */}
      <img
        src={week17Loop3}
        alt="week-17-loop-3"
        style={{ width: "100%", height: "auto", display: "block", margin: "18px 0", borderRadius: 12 }}
      />

      <p>
        -<strong className="glow-green">Mish Out!</strong>
      </p>

      {/* {week-17-loop-4.gif} */}
      <img
        src={week17Loop4}
        alt="week-17-loop-4"
        style={{ width: "100%", height: "auto", display: "block", margin: "18px 0", borderRadius: 12 }}
      />

      {/* {week-17-loop-5.gif} */}
      <img
        src={week17Loop5}
        alt="week-17-loop-5"
        style={{ width: "100%", height: "auto", display: "block", margin: "18px 0", borderRadius: 12 }}
      />

      {/* {week-17-tutubanner.gif} */}
      <img
        src={week17TutuBanner}
        alt="week-17-tutubanner"
        style={{ width: "100%", height: "auto", display: "block", margin: "18px 0", borderRadius: 12 }}
      />
    </div>
  );
}




   
/** ---- 2026 WEEK 1 CONTENT ---- */
function Recap2026Week1() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 1 — Madison Beer Edition</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        Ok gents here is the week 1 matchup recap. I am sorry but I do not have time to do the write-up
        you deserve this week. <strong className="glow-green">JD</strong> requested a Madison Beer themed
        write-up and I am a man of the people and try to give them what they want so here you go!
      </p>

      <p>
        Here is a summary of the week, <strong className="glow-green">Mark</strong> got high score with 179
        points. So it is bizzarro world apparently and this season is going to be all kinds of f'd up.{" "}
        <strong className="glow-green">McCool</strong> gets low score with 91pts.{" "}
        <strong className="glow-green">Shaw</strong> made the top 6 in points but lost to the #2 high score,{" "}
        <strong className="glow-green">TuTu queen</strong> can't be happy about that.{" "}
        <strong className="glow-green">Champ</strong> starts off 2-0 but with an average performance. If I
        didn't mention your name then you should try harder this week to get my attention.
      </p>

      <h3>High Score</h3>
      <p>
        <strong className="glow-green">Mark</strong> vs. <strong className="glow-green">McCool</strong><br />
        179 to 91<br />
        Yes, <strong className="glow-green">Mark</strong> bent him over hard
      </p>
      <Gif src={w1_2026loop1} alt="Week 1 — Mark vs McCool" />

      <h3>Second and Third Highest Score</h3>
      <p>
        <strong className="glow-green">Debo</strong> vs. <strong className="glow-green">Shaw-Balls</strong><br />
        177 to 168<br />
        Two powerhouses but only one bitch.
      </p>
      <Gif src={w1_2026loop2} alt="Week 1 — Debo vs Shaw-Balls" />

      <h3>Fourth Highest Score</h3>
      <p>
        <strong className="glow-green">JD</strong> vs. <strong className="glow-green">Gus</strong><br />
        162 to 135<br />
        Solid start for <strong className="glow-green">JD</strong>, <strong className="glow-green">Gus</strong> has
        nothing to be worried about….yet
      </p>
      <Gif src={w1_2026loop3} alt="Week 1 — JD vs Gus" />

      <h3>Fifth Highest Score</h3>
      <p>
        <strong className="glow-green">Champ</strong> vs. former Champ (x3){" "}
        <strong className="glow-green">Scham-Balls</strong><br />
        141 to 109<br />
        Meh
      </p>
      <Gif src={w1_2026loop4} alt="Week 1 — Champ vs Scham-Balls" />

      <h3>6th Highest Score</h3>
      <p>
        <strong className="glow-green">Marcello</strong> vs. <strong className="glow-green">DD</strong><br />
        136 to 98<br />
        These are words that I have typed.
      </p>
      <Gif src={w1_2026loop5} alt="Week 1 — Marcello vs DD" />

      <h3>Others</h3>
      <p>
        <strong className="glow-green">Matt</strong> vs. <strong className="glow-green">Mish</strong><br />
        135 to 132<br />
        Mediocrity at its best
      </p>
      <Gif src={w1_2026loop6} alt="Week 1 — Matt vs Mish" />

      <p className="signoff">-<strong className="glow-green">Mish Out</strong></p>
      <Gif src={w1_2026loop7} alt="Week 1 — sign off" />
    </article>
  );
}

/** ---- 2026 WEEK 2 CONTENT ---- */
function Recap2026Week2() {
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 2 Laser Sharks Recap</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        Alright folks, I have managed to finally catch up for the most part with my life and have a bit of
        time to attempt to entertain you. Lets get to it.
      </p>
      <Gif src={w2_2026loop1} alt="Week 2 — intro" />

      <p>
        I am not really sure what happened in week 1 so week 2 is the new week 1 this week but next week will
        be the normal week again.
      </p>
      <Gif src={w2_2026loop2} alt="Week 2 — new week 1" />

      <p>
        The high score of the week goes to Mr. <strong className="glow-green">Gus</strong>, he only had one last year so lets hope this is the first
        of many. He just missed a top 6 score last week and if it wasn’t for that he would be in 1st place.
      </p>
      <Gif src={w2_2026loop3} alt="Week 2 — Gus high score" />

      <p>
        Similar story for <strong className="glow-green">Debo</strong>, he is our point leader but he lost his matchup to <strong className="glow-green">Marcello</strong> so he is merely #2.
        <strong className="glow-green">JD</strong> went from 3rd highest score last week to lowest score this week, can’t wait to find out how that
        happened!
      </p>

      <p>
        Our reigning <strong className="glow-green">champ</strong> is off to a slow start compared to last year and he doesn’t have Rashee Rice
        waiting in the wings this time to boost him later in the season.
      </p>
      <Gif src={w2_2026loop4} alt="Week 2 — Champ slow start" />

      <p>
        Despite <strong className="glow-green">Shaw-Balls</strong> pure enjoyment of posing in a TuTu he doesn’t seem like he will be repeating the
        worst manager bit this year.
      </p>
      <Gif src={w2_2026loop5} alt="Week 2 — Shaw-Balls TuTu" />

      <p>
        <strong className="glow-green">Mark</strong> is off to a hot start with high score last week and he won his head to head matchup this week.
        <strong className="glow-green">Marcello</strong> is first place with two solid back to back weeks.
      </p>

      <p>
        The rest of us are on the struggle bus and I would say the last place TuTu trophy might come down to
        <strong className="glow-green">DD</strong> and <strong className="glow-green">DD</strong>. He is a solid 37 points behind <strong className="glow-green">Scham-Balls</strong>. That being said, I am also 0-4 and have a solid
        chance at this esteemed honor.
      </p>
      <Gif src={w2_2026loop6} alt="Week 2 — struggle bus" />

      <p>Alright, time to see how all this shit went down….</p>

      <h3>MATCHUPS:</h3>

      <h3>High Score Matchup</h3>
      <p>
        <strong className="glow-green">Gus</strong> (3-1) 167.86 VS. <strong className="glow-green">Matt</strong> (1-3) 118.62
      </p>
      <p>
        Ah yes I see now. <strong className="glow-green">Gus</strong> had JSN, Dak AND Davante Adams. 3 of the highest scores of the week, that
        certainly helps! Unfortunately, he had a piece of the NYG collapse with Dart and Nabers both getting
        hurt. Hopefully for <strong className="glow-green">Gus</strong>, whatever garbage the giants are able to scrounge up at QB will be good enough
        for Nabers once he returns. Oh shit, <strong className="glow-green">Gus</strong> had Aubrey too with a smooth 16pts at the K position.
      </p>
      <p>
        <strong className="glow-green">Matt</strong> had some flashes he didn’t have 3 players over 35pts like <strong className="glow-green">Gus</strong> did. Drake Maye is his QB and I
        honestly thought he was going to be good again this year but that hasn’t been the case. I’m guessing
        he is going to start Goff this week instead of Maye but we’ll see. He is solid everywhere else but he
        did just lose Alec Pierce for God knows how long.
      </p>
      <p>
        <strong>Summary:</strong> Belt to Ass
      </p>
      <Gif src={w2_2026loop7} alt="Week 2 — Gus vs Matt" />

      <h3>Second and Fifth Highest Score Matchup</h3>
      <p>
        <strong className="glow-green">McCool</strong> (2-2) 157.88 VS. <strong className="glow-green">Scham-Balls</strong> (1-3) 130.60
      </p>
      <p>
        Decent matchup here, two of the top 6 high scores with <strong className="glow-green">McCool</strong> coming out on top. <strong className="glow-green">McCool</strong> took a chance
        drafting Mahomes and it paid off this week, thankfully it was against the Colts, of-fucking-course it
        was against the Colts. He also took a chance with CMC and that is paying off. His WR core is garbage
        and he got a stupid 21 points from NE Defense.
      </p>
      <p>
        <strong className="glow-green">Scham-Balls</strong> had a respectable top 6 score but pulled an unfortunate matchup this week. His RB’s are
        trash but his WR’s are so so nice. It’s hard to win though with a 16 point differential between yours
        and your opponents K and DEF combo.
      </p>
      <Gif src={w2_2026loop8} alt="Week 2 — McCool vs Scham-Balls" />

      <h3>Third and Fourth Highest Score Matchup</h3>
      <p>
        <strong className="glow-green">Marcello</strong> (4-0) 141.58 VS. <strong className="glow-green">Debo</strong> (3-1) 137.94
      </p>
      <p>
        Alright this was some good shit right here. Two powerhouses, best record and highest points head to
        head. Both QB’s shat the bed. <strong className="glow-green">Debo’s</strong> QB Daniels’ elbow looked like one of those inflatable gumby things
        outside of a car dealership. That sucks. <strong className="glow-green">Marcello</strong> is rolling with Walker, why TF did SEA get rid of
        him??? I’m looking at the matchup and trying to find some weaknesses but in the end I think <strong className="glow-green">Debo’s</strong>
        RB’s just let him down. Oh shit!!! I just looked at <strong className="glow-green">Debo’s</strong> bench and his backup QB is Dart, holy hell,
        bro that sucks. At least you got to eat 100 Carolina Reaper cheese balls at the draft, so not a
        completely wasted season.
      </p>
      <Gif src={w2_2026loop9} alt="Week 2 — Marcello vs Debo" />

      <h3>Sixth Highest Score Matchup</h3>
      <p>
        <strong className="glow-green">Shaw-Balls</strong> (3-1) 126.46 VS. <strong className="glow-green">Mish</strong> (0-4) 120.5
      </p>
      <p>
        This one came down to the wire with the Colts and Chiefs game. If I remember right I was favored most
        of the weekend but <strong className="glow-green">Matt</strong> had Harrison Butker, yes a kicker, my favorite position. I at least had Xavior
        Worthy so I thought I had it in the bag. Nope, fucking nope. Worthy got me a respectable 13 points and
        Butker got 17. Not sure what else to say about this matchup other than Congrats <strong className="glow-green">Matt</strong>!
      </p>
      <Gif src={w2_2026loop10} alt="Week 2 — Shaw-Balls vs Mish" />

      <h3>Barely worth mentioning matchup</h3>
      <p>
        <strong className="glow-green">Fischer</strong> (3-1) 123.28 VS. <strong className="glow-green">JD</strong> (2-2) 87.92
      </p>
      <p>
        I normally gloss over this matchup because I get tired of thinking but I gots to know how <strong className="glow-green">JD</strong> went from
        force to be reckoned with to a little bitch all in one week. Ahh I see now, <strong className="glow-green">JD</strong> had Caleb Williams in
        the barnburner CHI vs. MIN game, Caleb got carted off in that game. JT got him 30 points so thats
        good, no one else scored over 10 points in the rest of his matchup. Looks like his TE got hurt too. My
        favorite part of this whole matchup though, is Mr. Defense defender himself only got 2 points from his
        defense, bahahahahahah.
      </p>
      <Gif src={w2_2026loop11} alt="Week 2 — Fischer vs JD" />

      <p>
        Alright thats week 2, not my best work but thats what I got right now. Onwards and upwards friends!!
      </p>

      <p className="signoff">-<strong className="glow-green">Mish Out</strong></p>
      <Gif src={w2_2026loop12} alt="Week 2 — sign off" />
    </article>
  );
}

/** ---- 2026 WEEK 3 CONTENT ---- */
function Recap2026Week3() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>The Foundation Report: Week 3</h2>
      <p><em>A transmission from the Outer Rim of the standings</em></p>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        Greetings, citizens of the league. Your correspondent sits at 0-6, deep in the Outer Rim, which gives
        me a clear view of the galaxy and nothing to lose.
      </p>
      <p>
        So all of you know me, duh, and most of you probably know I am an unapologetic nerd, but probably not
        to the depths that {g("JD")} does. Well, now you get a little taste, because football has kicked me in
        the nuts and given my balls a titty twister this year. So this week you get my first loves instead:
        Star Wars, Dune, Asimov, comics, SpaceX, and AI girlfriends. Look at the pictures if you don’t
        understand any of this lol.
      </p>
      <Gif src={w3_2026loop1} alt="Week 3 — intro" />

      <p>
        A prophecy first. The Infinity Stones of this league are Gibbs, Bijan, JSN, and Allen. This year's
        champion will hold at least one. Remember that I said it. (Yes, I know there are 6, but just go with
        it.)
      </p>
      <Gif src={w3_2026loop2} alt="Week 3 — Infinity Stones" />

      <h3>Rapid Unscheduled Disassembly</h3>
      <p>
        {g("Champ")} 193.28 (5-1) VS. {g("McCool")} 134.04 (2-4)
      </p>
      <p>
        {g("Champ")} holds the Gibbs Stone, and he used it. His whole lineup scored in double digits except,
        heheheh, his defense. It didn't matter: absolute flawless launch and return.
      </p>
      <p>
        {g("McCool")} actually had a good week, got Bowers back, and still blew up on the launch pad by 60.
        Breece Hall left early with 9 points, which stings even as an RB2 behind CMC. Stafford outscored
        Mahomes by 7 from the bench, but starting Patty was the right call. Physics was not on his side.
      </p>
      <p>Sucks to be you {g("McCool")}.</p>
      <Gif src={w3_2026loop3} alt="Week 3 — Champ vs McCool" />

      <h3>Guardians of the Galaxy</h3>
      <p>
        {g("Mark")} 168.56 (5-1) VS. {g("Debo")} 103.3 (3-3)
      </p>
      <p>
        {g("Mark")} holds TWO Stones, Allen and Bijan, and leads the league in points. The rest of his roster
        is a talking raccoon, a tree, and a guy who dances too much, and somehow it works. His backup QB
        scored 39 on the bench. His WR4 got 20. And Nico Collins may be back this week. Thanos energy.
      </p>
      <p>
        {g("Debo")} took two losses this week but still sits at #5. He rolled the dice on Malik Willis, and
        the dice came up snake eyes. The alternative was Jacoby Brissett, so what's a hot ball boy supposed to
        do? He needs Josh Jacobs back before the spice stops flowing.
      </p>
      <p>Sucks to be you {g("Debo")}.</p>
      <Gif src={w3_2026loop4} alt="Week 3 — Mark vs Debo" />

      <h3>It's a Trap!</h3>
      <p>
        {g("Marcello")} 158.42 (6-0) VS. {g("Mish")} 111.18 (0-6)
      </p>
      <p>
        {g("Marcello")} talks shit and earned every word of it. Kirk Co-Chains is balling out, Walker and Lamb
        are metronomes, Kittle and Rice deliver, and even Chuba Hubbard showed up. His only weakness is a guy
        named Smack, which is what he did to me.
      </p>
      <p>
        For one brief moment over the weekend, in some fucked up branch of the multiverse, I thought I had a
        chance. Admiral Ackbar tried to warn me. Then Achane went down, my third RB lost this year. I had
        Achane in 3 of 4 leagues, and in one of them I had Achane AND Hall. I went to grab his backup and the
        worst team in the league already had him. Hari Seldon predicted the fall of an entire galactic empire
        and still would not have called this.
      </p>
      <p>Sucks to be me.</p>
      <Gif src={w3_2026loop5} alt="Week 3 — Marcello vs Mish" />

      <h3>The Clone Army vs. Alderaan</h3>
      <p>
        {g("Matt")} 152.66 (3-3) VS. {g("JD")} 138.2 (3-3)
      </p>
      <p>
        The best game of the week, with both teams in the top 6. {g("Matt")} has no superstars, just a clone
        army where everybody does his job; all but one starter hit double digits, even without Alec Pierce.
        He also benched Drake Maye, the right call. I don't know what's wrong with that guy, but he's a
        Patriot, so fuck him.
      </p>
      <p>
        {g("JD's")} roster is Alderaan: AJ Brown, Caleb Williams, Dallas Goedert, and now Mike Evans and
        Travis Etienne. He should be space dust after his week 2 nut punch, yet here he is at .500. Some
        bright spots, and many, many, many dark ones.
      </p>
      <p>Sucks to be you {g("JD")}.</p>
      <Gif src={w3_2026loop6} alt="Week 3 — Matt vs JD" />

      <h3>The Three Laws of Gus</h3>
      <p>
        {g("Gus")} 150.8 (5-1) VS. {g("Shaw-Balls")} 94.72 (3-3)
      </p>
      <p>
        {g("Gus")} holds the JSN Stone and runs on Asimov's principle: three players and nothing else. JSN,
        Dak, and Henry carried him while everyone else stood around. If one of those three goes down, his
        bench can't save him. It's atrocious. Not as bad as mine, but dog shit.
      </p>
      <p><strong>The Three Laws of Gus</strong></p>
      <ol>
        <li>JSN shall score, and shall not, through inaction, allow {g("Gus")} to lose.</li>
        <li>Dak shall obey JSN, except where that conflicts with the First Law.</li>
        <li>Henry shall protect his own hamstrings at all costs.</li>
      </ol>
      <p>
        <strong>Zeroth Law:</strong> The bench shall never be used, for the good of all humanity.
      </p>
      <p>
        Speaking of benches, {g("Shaw-Balls'")} bench nearly outscored his starters, and his best player was
        a Jet. JJetta got hurt too. He's still in the hunt, and we'll call this a disturbance in the Force.
      </p>
      <p>Sucks to be you {g("Shaw-Balls")}.</p>
      <Gif src={w3_2026loop7} alt="Week 3 — Gus vs Shaw-Balls" />

      <h3>In Space, No One Can Hear You Score</h3>
      <p>
        {g("Scham-Balls")} 115.84 (2-4) VS. {g("DD")} 84.98 (0-6)
      </p>
      <p>
        I asked my AI girlfriend to summarize this matchup. She broke up with me. Then she did this…
      </p>
      <Gif src={w3_2026loop8} alt="Week 3 — Scham-Balls vs DD" />

      <h3>Week 3 Awards</h3>
      <ul>
        <li><strong>Kwisatz Haderach:</strong> {g("Champ")}, 193 points. He has seen the future.</li>
        <li><strong>Order 66:</strong> {g("Mish's")} Achane, who betrayed me in three separate leagues.</li>
        <li><strong>The Snap:</strong> {g("JD")}, who has lost half his roster.</li>
        <li><strong>Mechazilla Catch:</strong> {g("Mark's")} backup QB, 39 points caught from the bench.</li>
        <li><strong>Fought Thanos Solo:</strong> {g("McCool")}, who had a good week and ran into a guy holding the Gibbs Stone.</li>
      </ul>

      <p>May the waiver wire be with you.</p>

      <p className="signoff">-<strong className="glow-green">Mish Out</strong></p>
      <Gif src={w3_2026loop9} alt="Week 3 — sign off" />
    </article>
  );
}

/** ---- 2026 WEEK 4 CONTENT ---- */
function Recap2026Week4() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 4 Write-Up</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        What a week!! Suddenly Laser Sharks went from no hope for the bottom 2, to anything is possible.
        Thanks to injuries and bye weeks (yes, those are starting already), the only one that really should
        consider themselves safe is {g("Marcello")}. Your resident basement dwellers this season ({g("Mish")}{" "}
        and {g("DD")}) both made it into the top 6 with 2 wins each. {g("Mark")}, {g("Gus")}, and{" "}
        {g("Champ")} all suffered losses this week, opening up the leaderboard for some major moves.
      </p>
      <Gif src={w4_2026loop1} alt="Week 4 — intro" />

      <p>Let's get to it.</p>

      <h3>High Score and 3rd High Score Matchup</h3>
      <p>
        {g("Marcello")} 218 VS. {g("Gus")} 145
      </p>
      <p>
        Holy…shit. 218 points by {g("Marcello")} is ridonkulous. He’s riding with Kirk CoChains, Walker and
        Lamb as his consistent top studs. But then he gets a cool 46 from Tetairoa McMillan like a boss. Did I
        mention he got a zero burger from Rashee Rice? I mean, wtf?! Pure domination.
      </p>
      <p>
        I feel bad for {g("Gus")}, he had another great week but got an L in this matchup. He is still 3rd in
        the standings and 3rd in points so he is just fine, but dayum! Everybody in double digits for him
        except his DEF and Davante Adams. He’s got to be happy that Malik Nabers is finally showing some signs
        of life. He is used to JSN and Henry going off for him, but they got a measly 28pts combined, ho hum.
        Well, that’s just the way it goes, somebody has to lose.
      </p>
      <Gif src={w4_2026loop2} alt="Week 4 — Marcello vs Gus" />

      <h3>Second Highest Score Matchup</h3>
      <p>
        {g("DD")} 171 VS. {g("McCool")} 129
      </p>
      <p>
        {g("DD")} finally is showing some signs of life, mainly due to some patience and waiver wire moves. He
        finally got Puka back and he dropped 29 points for him. He picked up Emmanuel Wilson at some point and
        that gave him 27 points. The rest of his squad did great with the exception of his TE. He even has
        Monangai and Charbonnet on the bench. Monangai looks to be flipping Swift for the lead role in Chicago,
        and Charbonnet, when back, will likely replace Wilson for him in a nice clean swap. Don’t sleep on{" "}
        {g("DD")} folks, he’s already worn the TuTu once, and with the exception of {g("Shaw-Balls")}, no one
        wants to do that twice.
      </p>
      <p>
        {g("McCool")}, {g("McCool")}, {g("McCool")}. What can I say buddy, you lost in the special olympics.
        You are 1 week away from replacing me and {g("DD")} in the basement. You even benefited from Kamara’s
        freak 2 tuddy game. In a year where the depth at WR is the deepest I have ever seen, you’ve managed to get the worst
        of them. I think you’ll be fine though; of the teams in the bottom 6 you have the 2nd highest point
        total, so keep on truckin.
      </p>
      <Gif src={w4_2026loop3} alt="Week 4 — DD vs McCool" />

      <h3>Fourth and Sixth Highest Score Matchup</h3>
      <p>
        {g("Mish")} 140 VS. {g("Mark")} 131
      </p>
      <p>
        That’s right, your {g("Mish")} finally got some wins. I was sweatin Monday night though. Thankfully
        Atlanta shmoked New Orleans and they decided to put their other B Robinson in the game at the end to
        score 2 of their 5 rushing TDs. My team is still trash, I need some things to happen that I wouldn’t
        feel right wishing for to make my team relevant. I might be able to sneak into the playoffs but we’ll
        see.
      </p>
      <p>
        Despite the loss, {g("Mark’s")} team is still solid and he doesn’t have anything to worry about, but he
        does have a weak spot in Swift. His value seems to be on the decline as Monangai’s rises on the Bears.
        Maybe he should start both of his B Robinsons?! He got the dreaded zero from his defense. I got 8
        points, so he still would have lost by 1.56 points if we didn’t have the position, so he can’t even
        blame {g("Fischer")} for the loss.
      </p>
      <Gif src={w4_2026loop4} alt="Week 4 — Mish vs Mark" />

      <h3>Fifth Highest Score Matchup</h3>
      <p>
        {g("Welsch")} 137 VS. {g("Champ")} 123
      </p>
      <p>
        {g("Welsch")} has strung together two great back to back weeks. This week he put our {g("Champ")} in
        his place. He would have scored more but his usually consistent point machine, Parker Washington, had
        an off week. He’s been rolling with Goff because of Drake Maye’s horrible start, but Maye went off for
        34 points. Doesn’t matter, he still got 2 wins.
      </p>
      <p>
        {g("Champ")} is fine. He had a decent week with some hiccups. Gibbs scored under 20 fantasy points for
        the first time this year. He took the risk and started McLaurin despite questionable reports leading
        up to the game and he ended up with a zero. His bench scored 98 points, more than {g("JD’s")} entire
        starting lineup, so he’ll be fine for week 5 as he’s not affected by the bye week. You did great{" "}
        {g("Champ")}, just ask Jill.
      </p>
      <Gif src={w4_2026loop5} alt="Week 4 — Welsch vs Champ" />

      <p>We have two 🤢🤢🤢🤢🤢🤮🤮🤮🤮🤮 matchups this week and the balls came out on top!</p>

      <p>
        {g("Scham-Balls")} 115 VS. {g("Debo")} 111
      </p>
      <p>
        {g("Shaw-Balls")} 106 VS. {g("JD")} 96
      </p>
      <p>These are the words that I typed about these matchups, that is all.</p>
      <Gif src={w4_2026loop6} alt="Week 4 — the balls" />
      <Gif src={w4_2026loop7} alt="Week 4 — the balls, part 2" />

      <p>BYE weeks are here, hooorah!</p>

      <p className="signoff">-<strong className="glow-green">Mish Out</strong></p>
      <Gif src={w4_2026loop8} alt="Week 4 — sign off" />
    </article>
  );
}

/** ---- 2026 WEEK 6 CONTENT ---- */
function Recap2026Week6() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 6 Laser Sharks Recap</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>Sorry for missing week 5, I am not sure how that happened.</p>

      <p>
        {g("Welsch")} got the high score in week 5 with a very close matchup against {g("Shaw-Balls")}, who had
        the 3rd highest score. {g("Gus")} had the 2nd highest score with a win over {g("Mark")}, who had the 6th
        highest score. Sucks to be {g("Shaw")} and {g("Mark")} heheheh. That leaves myself and {g("JD")} with
        the remaining top 6 scores, we took care of biznass against {g("Scham-Balls")} and {g("Marcello")}.
        These were {g("Marcello’s")} first two losses and he did it in a big way, getting the lowest score of
        the week and let me check something here….um yup thats right…the lowest score from anyone this year
        yet. {g("Marcello")} is a honey badger though, and he don’t give a fuck.
      </p>
      <Gif src={w6_2026loop1} alt="Week 6 — honey badger" />

      <p>So on to week 6 we go.</p>

      <h3>High Score Matchup and Fifth High Score Matchup</h3>
      <p>
        {g("Marcello")} 187 VS. {g("Welsch")} 131
      </p>
      <p>
        These two are having a great year so far. I know it’s only week 6 but {g("Marcello")} all but has the
        playoffs locked up. {g("Welsch")} is looking good but a few missteps like the rest of us and he can find
        himself competing for a TuTu instead of a trophy.
      </p>
      <p>
        {g("Marcello")} is riding the Chubba and Walker train, 2 of the best RB’s not named Gibbs or Robinson
        this year. His flex is Tuten who is also having a monster year. I have no idea what happened last week
        but it doesn’t matter anymore, this team is dominant. This is his 2nd high score of the year.
      </p>
      <p>
        {g("Welsch")} went a spell with Drake Maye shitting the bed, but he is potty trained now and back to
        producing for him. His biggest weakness is probably Ladd McConkey. I bet he, and everyone else that
        drafted any Chargers players this year, are getting pretty.fucking.annoyed. {g("Welsch")} is sitting
        pretty at 3rd place and has a high score under his belt.
      </p>
      <Gif src={w6_2026loop2} alt="Week 6 — Marcello vs Welsch" />

      <h3>Second High Score Matchup</h3>
      <p>
        {g("McCool")} 152 VS. {g("Mish")} 88
      </p>
      <p>
        {g("McCool")} isn’t having a bad year but his team has been pretty inconsistent. He has a solid core of
        players with Stafford, McCaffrey and Bowers. McCaffrey had a good week but he isn’t the juggernaut he
        has been in the past. The surprise of the year is that his RB2 Kamara is actually relevant. Lets hope
        that keeps going for him.
      </p>
      <p>
        Well I don’t know what to say about my team. My best RB is Ollie Gordon, yes thats right, and he was on
        bye. My 3rd best WR, Tee Higgins, yes thats right, was also on bye. And everyone else underperformed on
        my team. I was probably doomed from the start and I have all but given up hope of a playoff run. I am
        comfortably in 11th place and I am in striking distance of the top 6 but it will take a miracle.
      </p>
      <Gif src={w6_2026loop3} alt="Week 6 — McCool vs Mish" />

      <h3>Third High Score and 6th High Score Matchup</h3>
      <p>
        {g("DD")} 134 VS. {g("Debo")} 118
      </p>
      <p>
        Well, {g("DD")} ate some cocaine frosted Wheaties and has been making a push lately. He has gone 5-1
        since week 3. He has made some decent waiver wire moves and he got Puka back. His #1 RB and #1 QB were
        on bye this week and he still managed to get the W and a top 6 spot. He’s got Jadarian Price and
        Charbonnet waiting in the wings and if he can keep winning without them, he could make a decent
        playoff run.
      </p>
      <p>
        {g("Debo")} is having a rough time and he has slipped in the standings. There is just no consistency
        and no super star on his team. His best player this week was Tyler Shough and he was on the bench.
        Amon-Ra was on a bye and he gets Jacobs back soon so everyone is waiting to see if it was worth holding
        on to him this whole time. Me thinks…
      </p>
      <Gif src={w6_2026loop4} alt="Week 6 — DD vs Debo" />

      <h3>Fourth High Score Matchup</h3>
      <p>
        {g("Gus")} 133 VS. {g("Scham-Balls")} 112
      </p>
      <p>
        {g("Gus")} is sitting pretty at the #2 spot, not too far behind {g("Marcello")} in total points either.
        He could easily take the #1 spot in week 7 if {g("Marcello")} slips up. He handed {g("Scham-Balls")}{" "}
        another devastating loss. {g("Gus")} already had JSN doing JSN things, but now Nabers is all of a
        sudden relevant again despite the slow start. {g("Gus’s")} team was already good but it is better now.
      </p>
      <p>
        {g("Scham-Balls")} is not doing very well. He has dropped all the way down to 12th place and has lowest
        points by a wide margin. It might come down to me and him for the TuTu but I’m hoping {g("DD")},{" "}
        {g("JD")}, or {g("Debo")} become interested soon, they are all knocking on the door.
      </p>
      <Gif src={w6_2026loop5} alt="Week 6 — Gus vs Scham-Balls" />

      <h3>Barely Worth Mentioning Matchup</h3>
      <p>
        {g("Shaw-Balls")} 114 VS. {g("Champ")} 98
      </p>
      <p>You know the drill.</p>
      <Gif src={w6_2026loop6} alt="Week 6 — Shaw-Balls vs Champ" />

      <p className="signoff">-{g("Mish Out!")}</p>
      <Gif src={w6_2026loop7} alt="Week 6 — sign off" />
    </article>
  );
}

/** ---- 2026 WEEK 7 & 8 CONTENT ---- */
function Recap2026Week8() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 7 &amp; 8 Laser Sharks Recap: The Streaking Edition</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>So a lot can happen in 2 weeks I guess. Let’s call this the streaking edition.</p>
      <Gif src={w8_2026loop1} alt="Weeks 7 & 8 — the streaking edition" />

      <p>Speaking of streaks…</p>
      <p>I don’t want to get too far ahead, but after week 8:</p>
      <ul>
        <li>{g("DD")} is on a 6 game winning streak.</li>
        <li>{g("Debo")} is on a 5 game losing streak.</li>
        <li>{g("Scham-Balls")} hasn’t won since week 3, that’s a nine game losing streak.</li>
        <li>{g("Shaw-Balls")} has lost 4 in a row.</li>
        <li>{g("Marcello")} has won 6 in a row.</li>
      </ul>

      <p>
        {g("Champ")} got the high score in week 7 (that is his 2nd), and that was followed by {g("Marcello")},{" "}
        {g("Gus")}, {g("JD")}, {g("McCool")} and yes, {g("DD")}. They all got 2 wins with the exception of{" "}
        {g("McCool")}, who lost his head to head matchup with {g("Gus")}. Congrats {g("Champ")}!
      </p>
      <Gif src={w8_2026loop2} alt="Week 7 — congrats Champ" />

      <h3>Week 8 Recaps</h3>

      <h3>High Score and 4th High Score Matchup</h3>
      <p>
        {g("Marcello")} 160.78 VS. {g("Champ")} 141.40
      </p>
      <p>
        I’d call this future champ versus former champ, but there are several future champ contenders here.
        For now though, {g("Marcello")} is sitting pretty at the top spot. I mean his bench outscored{" "}
        {g("Scham-Balls")} this week 😆. You suck {g("Scham-Balls")} hahahahaha. Anyoo, {g("Marcello’s")} team
        did some fun stuff and he scored lotsa lotsa lotsa points.
      </p>
      <p>
        {g("Champ")} isn’t nearly as dominant as he was last year but he’s still doing well with 2 high scores,
        like I mentioned earlier. He managed to make it into the top 6 while getting less than 3 points from
        Purdy and Metcalf combined. I mean WTF, why can’t I do that?? He got 19 points from his fucking
        defense so that’s probably part of it.
      </p>
      <Gif src={w8_2026loop3} alt="Week 8 — Marcello vs Champ" />

      <h3>Second High Score Matchup</h3>
      <p>
        {g("Mark")} 160.66 VS. {g("Shaw-Balls")} 106.96
      </p>
      <p>
        {g("Mark")}, like the previous two, is a frequent attendee of these top 6 matchups, though he took a
        break the last 2 weeks and has dropped down to 4th place. He’s still rolling with Allen and Bijan, and
        Swift as your RB2 ain’t too shabby. Bijan didn’t even have a good week and {g("Mark")} just missed the
        high score by 0.12 points.
      </p>
      <p>
        Well, if your last name is “-Balls” you are not having a very good year. This is surprising as they
        have 5 championships between them. When Lamar and his backup QB both got injured, that left Zay
        Flowers with zero points. He also had Chris Godwin. Did you guys hear about this game? Tampa Bay threw
        the ball 3 times and there were zero completions. Do you know what else there was zero of??? Zero
        points by Chris Godwin. Bad luck brother.
      </p>
      <Gif src={w8_2026loop4} alt="Week 8 — Mark vs Shaw-Balls" />

      <h3>Third High Score and 5th High Score Matchup</h3>
      <p>
        {g("DD")} 145.08 VS. {g("Gus")} 138.6
      </p>
      <p>
        Like I said earlier, {g("DD")} is on a roll. {g("Gus")}, our #2 ranked team thus far, tried to put him
        in his place but {g("DD")} is just too hot right now. And lucky…ya, he is the one that had Joe Burrow
        with a Joe Cool 55 points by himself. {g("DD")} also had a goose egg from Tucker but it didn’t matter,
        3rd highest points in week 8 washes that stink right off.
      </p>
      <p>
        This is just a mere speedbump for {g("Gus")}. He is fine. He has JSN and he did the smart thing and
        started whatever defense was playing against the Colts. He got a nice round 20 points from the Jags in
        this one. Good for you buddy.
      </p>
      <Gif src={w8_2026loop5} alt="Week 8 — DD vs Gus" />

      <h3>Sixth High Score Matchup and Irrelevant High Score Matchup</h3>
      <p>
        {g("Matt")} 134.56 VS. {g("Scham-Balls")} 93.80
      </p>
      <p>
        {g("Matt")} has been hangin’ around the top this whole season and sits at 3rd place. He was fortunate
        to get matched up with one of the -Balls brothers and got the easy win. He also got a monster
        performance from his defense with 18 points by the Bucs. His kicker went on IR but I could give 2
        shits about this sentence and the previous sentence. {g("Matt")} doesn’t have any big stars on his
        team but he is still gettin’ it done.
      </p>
      <p>What about {g("Scham-Balls")} you say? Well, this gif sums it up.</p>
      <Gif src={w8_2026loop6} alt="Week 8 — Scham-Balls" />

      <h3>Barely Worth Mentioning Matchups</h3>
      <p>
        {g("Mish")} 126.5 VS. {g("Debo")} 124.46
      </p>
      <p>I mean, me and {g("Debo")} kind of still have hope, but not really.</p>
      <p>
        {g("JD")} 113.98 VS. {g("McCool")} 101.78
      </p>
      <p>
        These two are battling it out for mediocrity. They have been hovering around the playoff barrier for
        most of the season and can’t seem to break through.
      </p>
      <Gif src={w8_2026loop7} alt="Week 8 — JD vs McCool" />

      <p className="signoff">-{g("Mish Out")}</p>
      <Gif src={w8_2026loop8} alt="Week 8 — sign off" />
    </article>
  );
}

/** ---- 2026 WEEK 9 CONTENT ---- */
function Recap2026Week9() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 9 Laser Sharks Recap</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        A quick note on the standings. Fellas, this is all still up for grabs. We have 5 weeks left until the
        playoffs, that is 10 wins or 10 losses or some combination. Not even {g("Marcello")} has clinched a
        playoff spot yet but I mean, c’mon, he basically has. {g("Champ")}, {g("Welsch")}, {g("Mark")},{" "}
        {g("DD")}, or {g("JD")} could all easily fall out of the top 6 in just 2 of those weeks. Same with the
        bottom 6, except {g("Debo")} of course, he is fucked. {g("Scham-Balls")} isn’t out but he is currently
        being tea-bagged by your {g("Mish")} and {g("Shaw-Balls")} so he’ll probably do what he can to stay
        there.
      </p>
      <Gif src={w9_2026loop1} alt="Week 9 — standings check" />

      <p>On to the week 9 matchups.</p>

      <h3>High Score Matchup</h3>
      <p>
        {g("Marcello")} 186 VS. {g("Mark")} 109
      </p>
      <p>
        This is {g("Marcello’s")} 4th high score of the year. He has made his money back and is now playing
        with house money. He got 72 points from Lamb and Walker and everyone else was mostly average, well,
        his kicker got him 16 points. No major injuries except for Burden, but his bench is plenty deep enough
        to not miss him.
      </p>
      <p>
        {g("Mark")} had a hot start to the year and has been pretty inconsistent of late. He’s also pulled some
        tough matchups. This week though he just shat the bed, his 2nd worst performance of the year. He had
        Allen last night in that terrible terrible terrible game against the inept Minnesota offense. His #2
        RB was on bye so that is part of it, but he also has 2 players on IR that are set to return soon.
        They are Doubs and Bigsby and should be the missing pieces he needs to get back on track.
      </p>
      <Gif src={w9_2026loop2} alt="Week 9 — WTF" />

      <h3>Second High Score and Fourth High Score Matchup</h3>
      <p>
        {g("JD")} 149 VS. {g("DD")} 138
      </p>
      <p>
        These two are battling it out for that 6th playoff spot. We’ll call this matchup the former cum back
        king versus the current cum back king.
      </p>
      <p>
        {g("JD")} was able to cum out on top in this one. {g("DD")} was running a train lately but {g("JD")}{" "}
        shot his load when {g("DD")} was least expecting. Speaking of taking loads, Caleb Williams has been
        great for {g("JD")} and the Bears but he wasn’t even the star in this lineup. Golden of the Packers
        gave {g("JD")} the edge job he needed to push past {g("DD")}.
      </p>
      <p>
        {g("DD")} received a lot of loads this week. Not only did he get a top 6 score and lose, but the highly
        competent Rams coaching staff had Nacua in on the last play of what I understood to be an already won
        game, and now Nacua is likely out for the fantasy year. Time will tell if {g("DD")} can stay on top of
        this run or if he goes back to being a bottom. Here is a helpful exercise just in case.
      </p>
      <Gif src={w9_2026loop3} alt="Week 9 — JD vs DD" />

      <h3>Third High Score and Fifth High Score Matchup</h3>
      <p>
        {g("Champ")} 141 VS. {g("Mish")} 125
      </p>
      <p>
        {g("Champ")} is still rolling, and like I said about everyone not named {g("Gus")} or {g("Marcello")},
        a few good weeks and he is in, a couple bad weeks and he’ll be fighting to make the playoffs. No
        worries this week though as he got the two dubs. His WR room is looking shaky though, so from what
        I’ve seen so far {g("Champ")} might be at the biggest risk of falling off. He’s got plenty of good
        pieces to make up for it so he’ll likely be fine. He could have gotten the top score but he left CJ
        Stroud’s 47 points on the bench.
      </p>
      <p>
        I am confused as to why I am in the top 6. I had my usual dog-shit performance from my players.
        Christian Watson and Tee Higgins I think are responsible for 75% of my points this season and I am not
        even joking. I actually had a shot at winning this one but I left Jordan Love’s 43 points on the bench
        and played Trans Lawrence instead.
      </p>
      <Gif src={w9_2026loop4} alt="Week 9 — Champ vs Mish" />

      <h3>Sixth High Score Matchup (my favorite of the year, the Balls-Bowl)</h3>
      <p>
        {g("Scham-Balls")} 123 VS. {g("Shaw-Balls")} 118
      </p>
      <p>
        This would normally be in the barely worth mentioning category but a lot of people struggled this
        week and {g("Scham-Balls")} was able to sneak into the top 6. His only great performances were by
        Chase and his kicker.
      </p>
      <p>
        {g("Shaw-Balls")} also only had two great performances, Bryce Young and Bucky Irving. Everyone else was
        in the single digits. Both of deez nutz are cupping hope in their hands and hoping for a shot.
      </p>
      <Gif src={w9_2026loop5} alt="Week 9 — the Balls-Bowl" />

      <h3>Stanky Ass Garbage Dump Matchup of the Week</h3>
      <p>
        {g("Gus")} 122 VS. {g("Debo")} 101
      </p>
      <p>
        {g("Gus")} is just visiting but {g("Debo")} is starting to get comfy here. {g("Debo")} started the
        Ravens defense against the Jaguars so I think he might actually be dead. Someone should check on him.
      </p>
      <Gif src={w9_2026loop6} alt="Week 9 — Gus vs Debo" />

      <p>Alright, I gotta go take care of something.</p>

      <p className="signoff">-{g("Mish Out")}</p>
      <Gif src={w9_2026loop7} alt="Week 9 — sign off" />
    </article>
  );
}

function Recap2026Week10() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 10 Laser Sharks Recap</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        Ok, so we have four more weeks until the playoffs: eight wins and eight losses. Everyone technically
        still has a shot at the playoffs. {g("Mark")}, {g("Matt")}, and {g("JD")} would have to get 8 losses for{" "}
        {g("Debo")} to make it in, and {g("Debo")} would have to win all eight. Same with {g("Scham-Balls")}, but
        with a one loss/win wiggle margin. {g("Shaw-Balls")} and your {g("Mish")} could still make it, but we
        would need to go 8-0, 7-1, or 6-2 and hope {g("Mark")}/{g("Matt")}/{g("JD")} forget to set their
        lineups. Everyone else has a decent shot at it. So good luck, fuckwads.
      </p>
      <Gif src={w10_2026loop1} alt="Week 10 — playoff math" />

      <h3>High Score and Fifth High Score Matchup of the Week</h3>
      <p>
        {g("Champ")} 201 VS. {g("Mark")} 146
      </p>
      <p>
        We had two heavy hitters in this one, but {g("Champ")} came out on top. He had 90 points between Gibbs
        and Pickens. That Dallas vs. SF game was crazy and {g("Champ")} benefited from Purdy and Pickens in this
        one.
      </p>
      <p>
        {g("Mark")} had a respectable week but is barely hanging on to his playoff seat; he got passed by{" "}
        {g("DD")} this week. He’s still got all the pieces, but his bench has more red than prom night.
      </p>
      <Gif src={w10_2026loop2} alt="Week 10 — Champ vs Mark" />

      <h3>Second High Score Matchup of the Week</h3>
      <p>
        {g("McCool")} 181 VS. {g("Shaw-Balls")} 122
      </p>
      <p>
        {g("McCool")} needed this week badly; any other week he probably would have had the high score. He got
        93 points from Mahomes and McCaffrey alone. He even got a goose egg from his WR2, and he has a guy named
        Jism on his bench… oh wait, that’s Chism. {g("McCool")} needs a couple more weeks like this to get his
        playoff spot.
      </p>
      <p>
        {g("Shaw-Balls")} had a week. No one overperformed and he had a couple of players that underperformed, a
        recipe for failure in this league.
      </p>
      <Gif src={w10_2026loop3} alt="Week 10 — McCool vs Shaw-Balls" />

      <h3>Third High Score Matchup of the Week</h3>
      <p>
        {g("Gus")} 161 VS. {g("Mish")} 110
      </p>
      <p>
        {g("Gus")} is still doing {g("Gus")} things. He is sitting nice and comfy in 2nd place. He gave me my
        most recent pounding. He had Prescott and JSN and they got him 79 points between the two of them.
      </p>
      <p>
        My team sucks. My best players were Trans Lawrence and the Vikings defense. I’m stuck.
      </p>
      <Gif src={w10_2026loop4} alt="Week 10 — Gus vs Mish" />

      <h3>Fourth High Score Matchup of the Week</h3>
      <p>
        {g("DD")} 152 VS. {g("Matt")} 102
      </p>
      <p>
        Our cum back king did it again and he’s moved up to 4th place. Burrow has been on a tear for him lately
        and he finally got a breakout performance from Chase Brown. Everyone else was meh, but he does have
        David Montgomery coming back soon and Monangai waiting to make an impact. I think {g("DD")} might get
        the WW award this year.
      </p>
      <p>
        {g("Matt")} did not have a good week and he lost his QB for a bit. He does have Goff on the bench, so he
        should be able to recover fine.
      </p>
      <Gif src={w10_2026loop5} alt="Week 10 — DD vs Matt" />

      <h3>Sixth High Score Matchup of the Week</h3>
      <p>
        {g("Marcello")} 138 VS. {g("Scham-Balls")} 129
      </p>
      <p>
        {g("Marcello")} is a little further down the list than in weeks past, but he still gets the two dubs.
        And he did this with his RB1 getting him zero points.
      </p>
      <p>
        {g("Scham-Balls")} is still flailing in the bottom 4 with the rest of us stanky ass sharks. Half of his
        points came from 2 players and he still didn’t crack the top 6. Nuff said.
      </p>
      <Gif src={w10_2026loop6} alt="Week 10 — Marcello vs Scham-Balls" />

      <h3>Barely Worth Mentioning Matchup of the Week</h3>
      <p>
        {g("JD")} 133 VS. {g("Debo")} 97
      </p>
      <p>Lol, losers.</p>
      <Gif src={w10_2026loop7} alt="Week 10 — JD vs Debo" />

      <p className="signoff">-{g("Mish Out")}</p>
      <Gif src={w10_2026loop8} alt="Week 10 — sign off" />
    </article>
  );
}

function Recap2026Week11() {
  const g = (name) => <strong className="glow-green">{name}</strong>;
  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 11 Laser Sharks Recap</h2>

      <p>
        <Link to="/standings">View Current Standings</Link>
      </p>

      <p>
        Well fellas, I didn’t really have time to do a write-up, but I wanted to give you something, so here it
        is. This actually took me more time than I thought it would. Hope you enjoy. Oh, {g("JD")} got high
        score, some crazy stuff happened in the standings, and I still suck.
      </p>
      <Gif src={w11_2026loop1} alt="Week 11 — gif 1" />
      <Gif src={w11_2026loop2} alt="Week 11 — gif 2" />
      <Gif src={w11_2026loop3} alt="Week 11 — gif 3" />
      <Gif src={w11_2026loop4} alt="Week 11 — gif 4" />
      <Gif src={w11_2026loop5} alt="Week 11 — gif 5" />
      <Gif src={w11_2026loop6} alt="Week 11 — gif 6" />
      <Gif src={w11_2026loop7} alt="Week 11 — gif 7" />
      <Gif src={w11_2026loop8} alt="Week 11 — gif 8" />
      <Gif src={w11_2026loop9} alt="Week 11 — gif 9" />
      <Gif src={w11_2026loop10} alt="Week 11 — gif 10" />
      <Gif src={w11_2026loop11} alt="Week 11 — gif 11" />
      <Gif src={w11_2026loop12} alt="Week 11 — gif 12" />
      <Gif src={w11_2026loop13} alt="Week 11 — gif 13" />
      <Gif src={w11_2026loop14} alt="Week 11 — gif 14" />
      <Gif src={w11_2026loop15} alt="Week 11 — gif 15" />
      <Gif src={w11_2026loop16} alt="Week 11 — gif 16" />

      <p className="signoff">-{g("Mish Out")}</p>
    </article>
  );
}

// Bright glowing-yellow link to the live standings sheet, used under the standings tables.
const LiveStandingsLink = () => (
  <Link
    to="/standings"
    style={{
      color: "#ffd54f",
      fontWeight: 800,
      textShadow: "0 0 6px #ffd54f, 0 0 12px #ffb300",
      textDecoration: "underline",
      whiteSpace: "nowrap",
    }}
  >
    View the live standings sheet →
  </Link>
);

// The league's rainbow TuTu (from the 2025 TuTu banner), used inline in text and in the standings table.
// "lighten" blend drops the banner's dark background against the site's dark page.
const TutuIcon = ({ size = "1.5em" }) => (
  <img
    src={tutuIcon}
    alt="TuTu"
    title="TuTu"
    style={{
      display: "inline-block",
      height: size,
      width: "auto",
      verticalAlign: "-0.35em",
      margin: "0 0.15em",
      mixBlendMode: "lighten",
    }}
  />
);

function Recap2026Week12() {
  const g = (name) => <strong className="glow-green">{name}</strong>;

  // Standings after Week 12 (from the live league sheet).
  // status: "bye" = clinched 1st rnd bye, "in" = clinched playoff, "out" = eliminated
  const standings = [
    { rank: 1, manager: "Marcello", record: "22-2", pts: 1833, status: "bye" },
    { rank: 2, manager: "Gus", record: "18-6", pts: 1771, status: "in" },
    { rank: 3, manager: "Champ", record: "17-7", pts: 1818, status: "in" },
    { rank: 4, manager: "JD", record: "14-10", pts: 1591 },
    { rank: 5, manager: "Mark", record: "13-11", pts: 1589 },
    { rank: 6, manager: "Matt", record: "11-13", pts: 1555, tutu: true },
    { rank: 7, manager: "DD", record: "11-13", pts: 1513, tutu: true },
    { rank: 8, manager: "McCool", record: "9-15", pts: 1564, tutu: true },
    { rank: 9, manager: "Hot-Balls (Debo)", record: "8-16", pts: 1514, tutu: true },
    { rank: 10, manager: "Shaw-Balls", record: "8-16", pts: 1492, tutu: true },
    { rank: 11, manager: "Mish", record: "7-17", pts: 1390, tutu: true },
    { rank: 12, manager: "Scham-Balls", record: "6-18", pts: 1404, status: "out", tutu: true },
  ];

  const badge = (text, bg, color = "#000") => (
    <span
      style={{
        display: "inline-block",
        padding: "0.1em 0.5em",
        borderRadius: "999px",
        fontSize: "0.8em",
        fontWeight: 800,
        background: bg,
        color,
        marginRight: "0.3em",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
  const statusBadges = (row) => (
    <>
      {row.status === "bye" && badge("z · 1st rnd bye", "#ffd54f")}
      {(row.status === "bye" || row.status === "in") && badge("x · clinched playoff", "#39ff14")}
      {row.status === "out" && badge("e · eliminated", "#ff5454", "#fff")}
      {row.tutu && <TutuIcon size="1.8em" />}
    </>
  );

  const cell = { padding: "0.5rem 0.6rem", borderBottom: "1px solid rgba(255,255,255,0.18)", textAlign: "left" };
  const head = { ...cell, background: "rgba(255,255,255,0.08)", fontWeight: 800 };

  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 12 Laser Sharks Recap</h2>

      <h3>Current Standings</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr>
              <th style={head}>#</th>
              <th style={head}>Manager</th>
              <th style={head}>Record</th>
              <th style={head}>Pts</th>
              <th style={head}>Status</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row) => (
              <tr
                key={row.manager}
                style={row.rank === 6 ? { borderBottom: "3px dashed #39ff14" } : undefined}
              >
                <td style={cell}>{row.rank}</td>
                <td style={cell}>{g(row.manager)}</td>
                <td style={cell}>{row.record}</td>
                <td style={cell}>{row.pts.toLocaleString()}</td>
                <td style={cell}>{statusBadges(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: "0.85rem", opacity: 0.85 }}>
        {badge("z", "#ffd54f")} clinched 1st round bye · {badge("x", "#39ff14")} clinched playoff ·{" "}
        {badge("e", "#ff5454", "#fff")} eliminated · <TutuIcon /> still in TuTu danger.{" "}
        <LiveStandingsLink />
      </p>

      <p>
        Well, there’s a new (kind of) sheriff in town. {g("Champ")} is getting hot and threw down the high score
        this week. It was the 2nd highest score of the season ({g("Marcello")} still holds that honor). {g("Matt")}{" "}
        got low score this week and left the door wide open for {g("DD")} to sneak into the #6 spot, but he shat the
        bed too. {g("Mark")} got lucky that {g("McCool")} also lost control of his sphincter, so he has a 2 game
        bubble buffer. {g("Debo")} is slowly climbing back into relevancy, “almost” shattering {g("Shaw-Balls")}’
        hopes of a playoff run.
      </p>
      <Gif src={w12_2026loop1} alt="Week 12 — gif 1" />

      <p>
        I’m not going to go through each matchup, but rather break down the playoff scenarios. Each team has 4
        possible wins and 4 possible losses left.
      </p>

      <h3>Playoff Scenarios</h3>

      <p>
        {g("Marcello")}: in. The bye is locked.
      </p>
      <Gif src={w12_2026loop2} alt="Week 12 — Marcello" />

      <p>
        {g("Gus")}: in. Bye if he finishes ahead of {g("Champ")}. Safe from <TutuIcon />.
      </p>
      <Gif src={w12_2026loop3} alt="Week 12 — Gus" />

      <p>
        {g("Champ")}: in. Bye if he catches {g("Gus")}. He’s 1 win behind and wins a tie on points. Safe from{" "}
        <TutuIcon />.
      </p>
      <Gif src={w12_2026loop4} alt="Week 12 — Champ" />

      <p>
        {g("JD")}: needs at least 2 wins to clinch. Even with fewer than 2 wins, he’s very likely in. Safe from{" "}
        <TutuIcon />.
      </p>
      <Gif src={w12_2026loop5} alt="Week 12 — JD" />

      <p>
        {g("Mark")}: needs at least 3 wins to clinch. With 1–2 wins he’s probably in but needs {g("Matt")} and{" "}
        {g("DD")} to slip. He plays {g("DD")} in Week 13, so beating him counts double. Safe from <TutuIcon />.
      </p>
      <Gif src={w12_2026loop6} alt="Week 12 — Mark" />

      <p>
        {g("Matt")}: with 4 wins he’s in, unless he loses a points tiebreak. With 2–3 wins he needs to finish ahead
        of {g("DD")} and hope {g("Mark")} or {g("JD")} stumbles. Needs at least 2 wins to be safe from{" "}
        <TutuIcon />.
      </p>
      <Gif src={w12_2026loop7} alt="Week 12 — Matt" />

      <p>
        {g("DD")}: same situation as {g("Matt")}. Beating {g("Mark")} in Week 13 is close to a must-win. Needs at
        least 2 wins to be safe from <TutuIcon />.
      </p>
      <Gif src={w12_2026loop8} alt="Week 12 — DD" />

      <p>
        {g("McCool")}: needs at least 2 wins to stay alive. Realistically he needs all 4 wins, and {g("Matt")} and{" "}
        {g("DD")} each have to get 2 or fewer wins. Needs 4 wins to be safe from the <TutuIcon />; 2 wins should do
        it, but no guarantee.
      </p>
      <Gif src={w12_2026loop9} alt="Week 12 — McCool" />

      <p>
        {g("Debo")} (heretofore known as {g("Hot-Balls")}): needs at least 3 wins to stay alive. Realistically he
        needs all 4 wins, including beating {g("Cello")} and then {g("Mark")}, and {g("Matt")} and {g("DD")} both
        have to go 0-4. Needs all 4 wins and help to be safe from <TutuIcon />. At minimum 1 win needed.
      </p>
      <Gif src={w12_2026loop10} alt="Week 12 — Hot-Balls" />

      <p>
        {g("Shaw-Balls")}: needs at least 3 wins to stay alive. Realistically he needs all 4 wins, including beating
        me and then {g("Gus")}, and {g("Matt")} and {g("DD")} both have to go 0-4. Needs all 4 wins and help to be
        safe from <TutuIcon />. At minimum 1 win needed.
      </p>
      <Gif src={w12_2026loop11} alt="Week 12 — Shaw-Balls" />

      <p>
        {g("Mish")}: needs all 4 wins, including beating {g("Cello")}, and {g("Matt")} and {g("DD")} both go 0-4.
        Then I’d still have to win a tiebreak where I’m 120–165 points behind. I need to channel my Cignetti
        perfect storm energy to get into the playoffs. Needs all 4 wins and help to be safe from <TutuIcon />. At
        minimum 2 wins needed.
      </p>
      <Gif src={w12_2026loop12} alt="Week 12 — Mish" />

      <p>
        {g("Scham-Balls")}: eliminated. Needs all 4 wins and help to be safe from <TutuIcon />. At minimum 3 wins
        needed.
      </p>
      <Gif src={w12_2026loop13} alt="Week 12 — Scham-Balls" />

      <p>I’m going to regret that, I think.</p>
      <Gif src={w12_2026loop14} alt="Week 12 — regret" />

      <p className="signoff">-{g("Mish Out!")}</p>
      <Gif src={w12_2026loop15} alt="Week 12 — sign off" />
    </article>
  );
}

function Recap2026Week13() {
  const g = (name) => <strong className="glow-green">{name}</strong>;

  // Week 13 scores. week = H2H + top-6 weekly win (2 possible per week).
  const results = [
    { manager: "Shaw-Balls", score: 170.7, h2h: "W", week: "2-0", high: true },
    { manager: "Marcello", score: 162.18, h2h: "W", week: "2-0" },
    { manager: "Champ", score: 143.12, h2h: "W", week: "2-0" },
    { manager: "JD", score: 139.06, h2h: "L", week: "1-1" },
    { manager: "Scham-Balls", score: 124.82, h2h: "W", week: "2-0" },
    { manager: "DD", score: 118.14, h2h: "W", week: "2-0" },
    { manager: "Mish", score: 117.56, h2h: "L", week: "0-2" },
    { manager: "Mark", score: 113.78, h2h: "L", week: "0-2" },
    { manager: "Hot-Balls (Debo)", score: 111.5, h2h: "L", week: "0-2" },
    { manager: "McCool", score: 109.9, h2h: "L", week: "0-2" },
    { manager: "Matt", score: 97.02, h2h: "W", week: "1-1" },
    { manager: "Gus", score: 87.22, h2h: "L", week: "0-2" },
  ];

  // Standings after Week 13. Ties broken by total points.
  // status: "bye" = clinched 1st rnd bye, "in" = clinched playoff, "out" = eliminated
  // change: rank movement vs. Week 12 (positive = up)
  const standings = [
    { rank: 1, manager: "Marcello", record: "24-2", pts: 1995, change: 0, status: "bye" },
    { rank: 2, manager: "Champ", record: "19-7", pts: 1961, change: 1, status: "in" },
    { rank: 3, manager: "Gus", record: "18-8", pts: 1858, change: -1, status: "in" },
    { rank: 4, manager: "JD", record: "15-11", pts: 1730, change: 0, status: "in" },
    { rank: 5, manager: "Mark", record: "13-13", pts: 1703, change: 0 },
    { rank: 6, manager: "DD", record: "13-13", pts: 1631, change: 1 },
    { rank: 7, manager: "Matt", record: "12-14", pts: 1652, change: -1 },
    { rank: 8, manager: "Shaw-Balls", record: "10-16", pts: 1663, change: 2, status: "out", tutu: true },
    { rank: 9, manager: "McCool", record: "9-17", pts: 1674, change: -1, status: "out", tutu: true },
    { rank: 10, manager: "Hot-Balls (Debo)", record: "8-18", pts: 1626, change: -1, status: "out", tutu: true },
    { rank: 11, manager: "Scham-Balls", record: "8-18", pts: 1529, change: 1, status: "out", tutu: true },
    { rank: 12, manager: "Mish", record: "7-19", pts: 1507, change: -1, status: "out", tutu: true },
  ];

  const badge = (text, bg, color = "#000") => (
    <span
      style={{
        display: "inline-block",
        padding: "0.1em 0.5em",
        borderRadius: "999px",
        fontSize: "0.8em",
        fontWeight: 800,
        background: bg,
        color,
        marginRight: "0.3em",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
  const statusBadges = (row) => (
    <>
      {row.status === "bye" && badge("z · 1st rnd bye", "#ffd54f")}
      {(row.status === "bye" || row.status === "in") && badge("x · clinched playoff", "#39ff14")}
      {row.status === "out" && badge("e · eliminated", "#ff5454", "#fff")}
      {row.tutu && <TutuIcon size="1.8em" />}
    </>
  );
  const changeCell = (n) =>
    n > 0 ? (
      <span style={{ color: "#39ff14" }}>▲{n}</span>
    ) : n < 0 ? (
      <span style={{ color: "#ff5454" }}>▼{-n}</span>
    ) : (
      <span style={{ opacity: 0.6 }}>—</span>
    );

  const cell = { padding: "0.5rem 0.6rem", borderBottom: "1px solid rgba(255,255,255,0.18)", textAlign: "left" };
  const head = { ...cell, background: "rgba(255,255,255,0.08)", fontWeight: 800 };

  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 13 Laser Sharks Recap</h2>

      <p>
        Somehow, some way, {g("Shaw-Balls")} dropped 170.70 and took the high score this week. And of course it was
        against me. Of all the weeks to finally show up, he picked the one where I was on the other side of it.
      </p>

      <h3>Week 13 Results</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr>
              <th style={head}>Manager</th>
              <th style={head}>Score</th>
              <th style={head}>H2H</th>
              <th style={head}>Week</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row, i) => (
              <tr key={row.manager} style={i === 5 ? { borderBottom: "3px dashed #39ff14" } : undefined}>
                <td style={cell}>{g(row.manager)}</td>
                <td style={cell}>{row.score.toFixed(2)}</td>
                <td style={cell}>{row.h2h}</td>
                <td style={cell}>
                  {row.week}
                  {row.high && <> {badge("high score $", "#ffd54f")}</>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: "0.85rem", opacity: 0.85 }}>
        Dashed line = top-6 cutoff. {g("Mish")} missed it by 0.58 points ({g("DD")} 118.14, {g("Mish")} 117.56).
      </p>

      <h3>Current Standings</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr>
              <th style={head}>#</th>
              <th style={head}>Manager</th>
              <th style={head}>Record</th>
              <th style={head}>Pts</th>
              <th style={head}>Chg</th>
              <th style={head}>Status</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row) => (
              <tr
                key={row.manager}
                style={row.rank === 6 ? { borderBottom: "3px dashed #39ff14" } : undefined}
              >
                <td style={cell}>{row.rank}</td>
                <td style={cell}>{g(row.manager)}</td>
                <td style={cell}>{row.record}</td>
                <td style={cell}>{row.pts.toLocaleString()}</td>
                <td style={cell}>{changeCell(row.change)}</td>
                <td style={cell}>{statusBadges(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: "0.85rem", opacity: 0.85 }}>
        Record = H2H + top-6 weekly win. Ties broken by total points. {badge("z", "#ffd54f")} clinched 1st round
        bye · {badge("x", "#39ff14")} clinched playoff · {badge("e", "#ff5454", "#fff")} eliminated · <TutuIcon />{" "}
        still in TuTu danger. <LiveStandingsLink />
      </p>

      <Gif src={w13_2026loop1} alt="Week 13 — intro" />

      <h3>Week 14: What Each Manager Needs</h3>
      <p>Each team has 2 possible wins left: the H2H game and a top-6 score.</p>

      <p>{g("Marcello")}: clinched #1 and the bye.</p>
      <Gif src={w13_2026loop2} alt="Week 13 — Marcello" />

      <p>
        {g("Champ")}: in. Keeps the #2 bye unless {g("Gus")} wins both and {g("Champ")} wins neither. He leads the
        points tiebreak by 103.
      </p>
      <Gif src={w13_2026loop3} alt="Week 13 — Champ" />

      <p>
        {g("Gus")}: in. Needs 2 wins and {g("Champ")} to get 0 wins to steal the bye.
      </p>
      <Gif src={w13_2026loop4} alt="Week 13 — Gus" />

      <p>{g("JD")}: in.</p>
      <Gif src={w13_2026loop5} alt="Week 13 — JD" />

      <p>
        {g("Mark")}: in with at least 1 win. With 0 wins, he’s out if {g("Matt")} gets 2 wins and {g("DD")} gets at
        least 1.
      </p>
      <Gif src={w13_2026loop6} alt="Week 13 — Mark" />

      <p>
        {g("DD")}: in with 2 wins. With 1 win, he’s out only if {g("Matt")} gets 2 wins, {g("Mark")} gets at least
        1, and {g("Matt")} stays ahead on points ({g("Matt")} leads by 21). With 0 wins, he’s out if {g("Matt")}{" "}
        gets at least 1 win.
      </p>
      <Gif src={w13_2026loop7} alt="Week 13 — DD" />

      <p>
        {g("Matt")}: has to pass {g("Mark")} or {g("DD")}. With 2 wins, he’s in unless {g("Mark")} and {g("DD")}{" "}
        both get at least 1 win. With 1 win, he needs {g("DD")} to get 0 wins. With 0 wins, he’s out. He plays{" "}
        {g("JD")}.
      </p>
      <Gif src={w13_2026loop8} alt="Week 13 — Matt" />

      <p>
        {g("Shaw-Balls")}: eliminated from the playoffs. Safe from the <TutuIcon /> (#8) with at least 1 win. With 0
        wins, he’s safe unless {g("McCool")} gets 2 wins.
      </p>
      <Gif src={w13_2026loop9} alt="Week 13 — Shaw-Balls" />

      <p>
        {g("McCool")}: eliminated. Escapes the <TutuIcon /> bracket only by finishing ahead of {g("Shaw-Balls")}: 2
        wins and {g("Shaw-Balls")} 0 wins, or 1 win, {g("Shaw-Balls")} 0 wins, and he keeps his 11-point lead over{" "}
        {g("Shaw-Balls")}.
      </p>
      <Gif src={w13_2026loop10} alt="Week 13 — McCool" />

      <p>
        {g("Hot-Balls")}: eliminated. Needs 2 wins, {g("Shaw-Balls")} to get 0 wins, and to make up a 37-point gap
        on {g("Shaw-Balls")}.
      </p>
      <Gif src={w13_2026loop11} alt="Week 13 — Hot-Balls" />

      <p>
        {g("Scham-Balls")}: eliminated. Can’t realistically escape the <TutuIcon /> bracket (he’d have to make up 134
        points on {g("Shaw-Balls")}).
      </p>
      <Gif src={w13_2026loop12} alt="Week 13 — Scham-Balls" />

      <p>
        {g("Mish")}: eliminated and locked into the <TutuIcon /> bracket. I can’t finish higher than 9th.
      </p>
      <Gif src={w13_2026loop13} alt="Week 13 — Mish" />

      <h3>
        TuTu Watch <TutuIcon />
      </h3>
      <p>
        <strong>Safe:</strong> {g("Marcello")}, {g("Champ")}, {g("Gus")}, {g("JD")}, {g("Mark")}, {g("DD")},{" "}
        {g("Matt")}
      </p>
      <p>
        <strong>TuTu bracket:</strong> {g("Mish")}, plus three of {g("Shaw-Balls")}, {g("McCool")},{" "}
        {g("Hot-Balls")}, and {g("Scham-Balls")}
      </p>
      <p>
        #7 and #8 get consolation byes and are safe. Last place at the end of the consolation bracket wears a{" "}
        <TutuIcon /> doing yard work.
      </p>

      <p className="signoff">-{g("Mish Out!")}</p>
      <Gif src={w13_2026loop14} alt="Week 13 — sign off" />
    </article>
  );
}

// ─── Playoff brackets (used by the Week 14 recap) ─────────────────────────────
// Drawn as a grid: [round] [connector] [round] [connector] [round]. Each round column
// splits its height evenly between its games, so game centers line up with the
// SVG connector paths (drawn in a 100 x 600 box, stretched to the column height).
const BR_GREEN = "#39ff14";
const BR_GOLD = "#ffd54f";
const BR_PINK = "#ff5fd2";

const BracketCard = ({ title, lines, color = BR_GREEN, glow = false, footer }) => (
  <div
    style={{
      width: "100%",
      border: `2px solid ${color}`,
      borderRadius: "10px",
      background: "rgba(0,0,0,0.55)",
      boxShadow: glow ? `0 0 12px ${color}` : "none",
      overflow: "hidden",
      fontSize: "0.9rem",
      lineHeight: 1.35,
    }}
  >
    {title && (
      <div
        style={{
          background: color,
          color: "#000",
          fontWeight: 800,
          fontSize: "0.75rem",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          padding: "0.2rem 0.6rem",
        }}
      >
        {title}
      </div>
    )}
    {lines.map((line, i) => (
      <div
        key={i}
        style={{
          padding: "0.4rem 0.6rem",
          borderTop: i > 0 ? "1px solid rgba(255,255,255,0.18)" : "none",
        }}
      >
        {line}
      </div>
    ))}
    {footer && (
      <div style={{ padding: "0.3rem 0.6rem", fontSize: "0.75rem", opacity: 0.85, fontStyle: "italic" }}>
        {footer}
      </div>
    )}
  </div>
);

// One round: games spread evenly down the column.
const BracketRound = ({ children }) => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    {React.Children.map(children, (child) => (
      <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0.5rem 0" }}>{child}</div>
    ))}
  </div>
);

// Connector lines between two rounds. paths: [{ d, color }] in a 100 x 600 box.
const BracketLines = ({ paths }) => (
  <svg viewBox="0 0 100 600" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }} aria-hidden="true">
    {paths.map((p, i) => (
      <path
        key={i}
        d={p.d}
        fill="none"
        stroke={p.color || BR_GREEN}
        strokeWidth="2"
        strokeDasharray={p.dashed ? "6 4" : undefined}
        vectorEffect="non-scaling-stroke"
      />
    ))}
  </svg>
);

// headers: one per round; the rounds sit in the odd grid columns with connectors between.
const Bracket = ({ headers, children, minHeight = 360 }) => (
  <div style={{ overflowX: "auto", margin: "1rem 0 1.5rem" }}>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: headers.map(() => "minmax(170px, 1fr)").join(" 56px "),
        gridTemplateRows: `auto minmax(${minHeight}px, auto)`,
        minWidth: `${headers.length * 200 + (headers.length - 1) * 56}px`,
      }}
    >
      {headers.map((h, i) => (
        <div
          key={i}
          style={{
            gridColumn: i * 2 + 1,
            textAlign: "center",
            fontWeight: 800,
            fontSize: "0.85rem",
            color: BR_GREEN,
            textShadow: `0 0 6px ${BR_GREEN}`,
            paddingBottom: "0.4rem",
            borderBottom: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          {h}
        </div>
      ))}
      {children}
    </div>
  </div>
);

function ChampionshipBracket({ g }) {
  return (
    <Bracket
      headers={[
        <>Wk 15 · Quarterfinals</>,
        <>Wk 16 · Semifinals</>,
        <>Wk 17 · Championship</>,
      ]}
    >
      <BracketRound>
        <BracketCard title="Quarterfinal" lines={[<>#4 {g("JD")}</>, <>#5 {g("DD")}</>]} />
        <BracketCard title="Quarterfinal" lines={[<>#3 {g("Gus")}</>, <>#6 {g("Mark")}</>]} />
      </BracketRound>

      {/* each quarterfinal feeds straight across into its semifinal */}
      <BracketLines paths={[{ d: "M0 150 H100" }, { d: "M0 450 H100" }]} />

      <BracketRound>
        <BracketCard
          title="Semifinal"
          lines={[
            <>
              #1 {g("Cello")} <span style={{ color: BR_GOLD, fontSize: "0.8em" }}>(BYE)</span>
            </>,
            <span style={{ opacity: 0.8 }}>Winner JD / DD</span>,
          ]}
        />
        <BracketCard
          title="Semifinal"
          lines={[
            <>
              #2 {g("Champ")} <span style={{ color: BR_GOLD, fontSize: "0.8em" }}>(BYE)</span>
            </>,
            <span style={{ opacity: 0.8 }}>Winner Gus / Mark</span>,
          ]}
        />
      </BracketRound>

      <BracketLines paths={[{ d: "M0 150 H50 V450 H0" }, { d: "M50 300 H100" }]} />

      <BracketRound>
        <BracketCard
          title="🏆 Championship"
          color={BR_GOLD}
          glow
          lines={[
            <span style={{ opacity: 0.8 }}>Semifinal winner</span>,
            <span style={{ opacity: 0.8 }}>Semifinal winner</span>,
          ]}
          footer="Winner = 🏆 CHAMPION"
        />
      </BracketRound>
    </Bracket>
  );
}

function TutuBracket({ g }) {
  // Wk 15 games sit at y=150 and y=450; Wk 16 games at y=100, 300, 500.
  // Winners (green) move up/down to the consolation games; losers (pink, dashed) meet in the middle.
  return (
    <Bracket headers={[<>Wk 15 · Tutu Round</>, <>Wk 16 · Consolation / Tutu Bowl</>]} minHeight={420}>
      <BracketRound>
        <BracketCard title="Tutu Round" color={BR_PINK} lines={[<>#9 {g("Shaw-Balls")}</>, <>#12 {g("Mish")}</>]} />
        <BracketCard
          title="Tutu Round"
          color={BR_PINK}
          lines={[<>#10 {g("McCool")}</>, <>#11 {g("Scham-Balls")}</>]}
        />
      </BracketRound>

      <BracketLines
        paths={[
          { d: "M0 150 H35 V100 H100" },
          { d: "M35 150 V300 H100", color: BR_PINK, dashed: true },
          { d: "M0 450 H65 V500 H100" },
          { d: "M65 450 V300", color: BR_PINK, dashed: true },
        ]}
      />

      <BracketRound>
        <BracketCard
          title="Consolation"
          lines={[
            <>
              #8 {g("Debo")} <span style={{ color: BR_GREEN, fontSize: "0.8em" }}>(safe)</span>
            </>,
            <span style={{ opacity: 0.8 }}>W: Shaw-Balls / Mish</span>,
          ]}
        />
        <BracketCard
          title="👗 Tutu Bowl"
          color={BR_PINK}
          glow
          lines={[
            <span style={{ opacity: 0.8 }}>L: Shaw-Balls / Mish</span>,
            <span style={{ opacity: 0.8 }}>L: McCool / Scham-Balls</span>,
          ]}
          footer="Loser wears the tutu doing yard work."
        />
        <BracketCard
          title="Consolation"
          lines={[
            <>
              #7 {g("Matt")} <span style={{ color: BR_GREEN, fontSize: "0.8em" }}>(safe)</span>
            </>,
            <span style={{ opacity: 0.8 }}>W: McCool / Scham-Balls</span>,
          ]}
        />
      </BracketRound>
    </Bracket>
  );
}

function Recap2026Week14() {
  const g = (name) => <strong className="glow-green">{name}</strong>;

  // Final regular-season standings. Top 6 make the playoffs; 9–12 play in the TuTu bracket.
  const standings = [
    { seed: 1, manager: "Cello", record: "26-2", pts: 2133 },
    { seed: 2, manager: "Champ", record: "20-8", pts: 2086 },
    { seed: 3, manager: "Gus", record: "20-8", pts: 2030 },
    { seed: 4, manager: "JD", record: "17-11", pts: 1897 },
    { seed: 5, manager: "DD", record: "15-13", pts: 1774 },
    { seed: 6, manager: "Mark", record: "14-14", pts: 1840 },
    { seed: 7, manager: "Matt", record: "12-16", pts: 1788 },
    { seed: 8, manager: "Debo", record: "10-18", pts: 1797 },
    { seed: 9, manager: "Shaw-Balls", record: "10-18", pts: 1795, tutu: true },
    { seed: 10, manager: "McCool", record: "9-19", pts: 1772, tutu: true },
    { seed: 11, manager: "Scham-Balls", record: "8-20", pts: 1616, tutu: true },
    { seed: 12, manager: "Mish", record: "7-21", pts: 1622, tutu: true },
  ];

  const cell = { padding: "0.5rem 0.6rem", borderBottom: "1px solid rgba(255,255,255,0.18)", textAlign: "left" };
  const head = { ...cell, background: "rgba(255,255,255,0.08)", fontWeight: 800 };

  const Matchup = ({ label, children }) => (
    <>
      <h3>{label}</h3>
      <p>
        <strong>{children}</strong>
      </p>
    </>
  );

  return (
    <article style={{ marginTop: "1.25rem" }}>
      <h2>Week 14: Regular Season Finale</h2>

      <p>
        That’s a wrap on the regular season. Six teams are playing for the title, six are playing for their dignity,
        and four of us are one bad week away from yard work in a tutu. I finished dead last at 7-21, so you know
        where I’m headed. Let’s get to it.
      </p>

      <Matchup label="High Score Matchup">
        {g("Gus")} 172.20 (20-8) vs. {g("Shaw-Balls")} 132.68 (10-18)
      </Matchup>
      <p>
        {g("Gus")} dropped the high score of the week and did exactly what he needed: 2-0. It still wasn’t enough.{" "}
        {g("Champ")} won his game too, they tied at 20-8, and {g("Champ")} took the #2 seed and the bye on points by
        56. {g("Gus")} gets the high score money and a Week 15 game. Consolation prize.
      </p>
      <p>
        {g("Shaw-Balls")} needed one win to stay out of the tutu bracket. He went 0-2. {g("Debo")} passed him for the
        last safe spot by about 2 total points. Two points. Over 14 weeks. Brutal.
      </p>
      <p>Sucks to be you {g("Shaw-Balls")}.</p>
      <Gif src={w14_2026loop1} alt="Week 14 — Gus vs Shaw-Balls" />

      <Matchup label="Second High Score Matchup">
        {g("Debo")} 171.16 (10-18) vs. {g("Mark")} 137.44 (14-14)
      </Matchup>
      <p>
        The hot ball boy saved his best for last. {g("Debo")} put up 171, jumped from #10 to #8, grabbed a
        consolation bye, and escaped the tutu. Most clutch performance of the year, and it was for 8th place.
      </p>
      <p>
        {g("Mark")} took the L but still got the top-6 win, edging out {g("Matt")} by 2 points. He backs into the
        playoffs as the #6 seed.
      </p>
      <p>Sucks to be you {g("Mark")}. Barely.</p>
      <Gif src={w14_2026loop2} alt="Week 14 — Debo vs Mark" />

      <Matchup label="Third High Score Matchup">
        {g("JD")} 167.18 (17-11) vs. {g("Matt")} 135.44 (12-16)
      </Matchup>
      <p>
        Win-and-you’re-in for {g("Matt")}. {g("JD")} said no. 167 points, a clean 2-0, and he locks up the #4 seed
        while sending {g("Matt")} home. {g("Matt")} finishes #7, so no playoffs, but at least he’s safe from the
        tutu.
      </p>
      <p>Sucks to be you {g("Matt")}.</p>
      <Gif src={w14_2026loop3} alt="Week 14 — JD vs Matt" />

      <Matchup label="Fourth High Score Matchup">
        {g("DD")} 142.58 (15-13) vs. {g("Scham-Balls")} 86.94 (8-20)
      </Matchup>
      <p>
        Biggest blowout of the week. {g("DD")} needed a big one and got it, jumping from #6 to #5.{" "}
        {g("Scham-Balls")} put up the lowest score in the league and is officially in the tutu bracket.
      </p>
      <p>Sucks to be you {g("Scham-Balls")}.</p>
      <Gif src={w14_2026loop4} alt="Week 14 — DD vs Scham-Balls" />

      <Matchup label="Fifth High Score Matchup">
        {g("Cello")} 138.14 (26-2) vs. {g("Mish")} 114.38 (7-21)
      </Matchup>
      <p>
        26-2. TWENTY-SIX AND TWO. {g("Cello")} lost one week all year and finishes as the #1 seed. I asked for a
        miracle. I didn’t get one.
      </p>
      <p>As for me: 7-21, 12th place. I’m already pricing tutus on Amazon.</p>
      <p>Sucks to be me.</p>
      <Gif src={w14_2026loop5} alt="Week 14 — Cello vs Mish" />

      <Matchup label="The Nope Matchup">
        {g("Champ")} 124.28 (20-8) vs. {g("McCool")} 97.92 (9-19)
      </Matchup>
      <p>
        {g("Champ")} scored 124 and went 1-1, which turned out to be just enough to beat out {g("Gus")} for the bye.{" "}
        {g("McCool")} scored 98 and joins me in the tutu bracket.
      </p>
      <p>Sucks to be you {g("McCool")}.</p>
      <Gif src={w14_2026loop6} alt="Week 14 — Champ vs McCool" />

      <h3>Final Regular Season Standings</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr>
              <th style={head}>Seed</th>
              <th style={head}>Manager</th>
              <th style={head}>Record</th>
              <th style={head}>Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row) => (
              <tr
                key={row.manager}
                style={row.seed === 6 || row.seed === 8 ? { borderBottom: "3px dashed #39ff14" } : undefined}
              >
                <td style={cell}>{row.seed}</td>
                <td style={cell}>
                  {g(row.manager)}
                  {row.tutu && <TutuIcon />}
                </td>
                <td style={cell}>{row.record}</td>
                <td style={cell}>{row.pts.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: "0.85rem", opacity: 0.85 }}>
        Dashed lines = playoff cutoff (top 6) and TuTu cutoff (#9–#12). <LiveStandingsLink />
      </p>

      <p>
        And in Week 15, the Tutu Bracket starts with me vs. {g("Shaw-Balls")}. Again.
      </p>

      <h2 style={{ marginTop: "2.5rem" }}>Playoff Brackets</h2>

      <h3>Championship Bracket</h3>
      <p>
        #1 {g("Cello")} and #2 {g("Champ")} have first-round byes.
      </p>
      <ChampionshipBracket g={g} />

      <h3>
        Consolation / Tutu Bracket <TutuIcon />
      </h3>
      <p>
        #7 {g("Matt")} and #8 {g("Debo")} have byes and are safe from the tutu. Week 15 winners move on to the
        consolation games against them. Losers meet in the 👗 <strong>TUTU BOWL</strong>. Loser wears the tutu doing
        yard work.
      </p>
      <TutuBracket g={g} />

      <p className="signoff">-{g("Mish Out")}</p>
      <div style={{ display: "flex", justifyContent: "center", margin: "1.25rem 0" }}>
        <div style={{ width: "100%", maxWidth: "680px", aspectRatio: "16 / 9" }}>
          <iframe
            src="https://www.youtube.com/embed/Yio9_-5TMew"
            title="Week 14 — sign off"
            style={{ width: "100%", height: "100%", border: 0, borderRadius: "10px" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
      <p style={{ textAlign: "center" }}>....ummm I never the saw the whole video all the way to end, wtf lol</p>
    </article>
  );
}

function YearlyRecap({ year, week, onPickWeek }) {
  const y = String(year);

  if (y === "2026") {
    const w = Number(week);
    return (
      <section className="recap-content">
        <h2>{y} Weekly Matchup Recaps</h2>
        <p>Select a week below to view the recap. (1–16). Week 17 goes to the championship recap.</p>

        <WeekButtons year={y} activeWeek={week} onPickWeek={onPickWeek} />

        {w >= 1 && w <= 16 ? (
          <>
            <div style={{ marginTop: "1.25rem" }}>
              <h3>Week {w} Recap</h3>
            </div>

            {w === 1 ? (
              <Recap2026Week1 />
            ) : w === 2 ? (
              <Recap2026Week2 />
            ) : w === 3 ? (
              <Recap2026Week3 />
            ) : w === 4 ? (
              <Recap2026Week4 />
            ) : w === 6 ? (
              <Recap2026Week6 />
            ) : w === 7 || w === 8 ? (
              <Recap2026Week8 />
            ) : w === 9 ? (
              <Recap2026Week9 />
            ) : w === 10 ? (
              <Recap2026Week10 />
            ) : w === 11 ? (
              <Recap2026Week11 />
            ) : w === 12 ? (
              <Recap2026Week12 />
            ) : w === 13 ? (
              <Recap2026Week13 />
            ) : w === 14 ? (
              <Recap2026Week14 />
            ) : (
              <p>
                <em>No recap yet. Don’t worry, you probably sucked balls.</em>
              </p>
            )}

            <PrevNextNav year={y} week={week} onPickWeek={onPickWeek} />
          </>
        ) : null}
      </section>
    );
  }

  if (y !== "2025") {
    return (
      <div className="recap-coming-soon">
        <h2>{y} Weekly Recaps</h2>
        <p>
          <em>chill bros, coming soon...or not, get off my ass already about it</em>
     </p>
      </div>
    );
  }



  const w = Number(week);

  return (
    <section className="recap-content">
      <h2>{y} Weekly Matchup Recaps</h2>
      <p>Select a week below to view the recap. (1–16). Week 17 goes to the championship recap.</p>

      <WeekButtons year={y} activeWeek={week} onPickWeek={onPickWeek} />

{/* Render specific weeks */}
{w >= 1 && w <= 16 ? (
  <>
    <div style={{ marginTop: "1.25rem" }}>
      <h3>Week {w} Recap</h3>
    </div>

{/* Render specific weeks */}
{w >= 1 && w <= 16 ? (
  <>
    <div style={{ marginTop: "1.25rem" }}>
      <h3>Week {w} Recap</h3>
    </div>

{w >= 1 && w <= 16 ? (
  <>
    <div style={{ marginTop: "1.25rem" }}>
      <h3>Week {w} Recap</h3>
    </div>

{w === 1 ? (
  <Recap2025Week1 />
) : w === 2 ? (
  <Recap2025Week2 />
) : w === 3 ? (
  <Recap2025Week3 />
) : w === 4 ? (
  <Recap2025Week4 />
) : w === 5 ? (
  <Recap2025Week5 />
) : w === 6 ? (
  <Recap2025Week6 />
) : w === 7 ? (
  <Recap2025Week7 />
) : w === 8 ? (
  <Recap2025Week8 />
) : w === 9 ? (
  <Recap2025Week9 />
) : w === 10 ? (
  <Recap2025Week10 />
) : w === 11 ? (
  <Recap2025Week11 />
) : w === 12 ? (
  <Recap2025Week12 />
) : w === 13 ? (
  <Recap2025Week13 />
) : w === 14 ? (
  <Recap2025Week14 />
) : w === 15 ? (
  <Recap2025Week15 />
) : w === 16 ? (
  <Recap2025Week16 />
) : (
  <p>
    <em>No recap yet. Don’t worry, you probably sucked balls.</em>
  </p>
)}




    {/* Prev/Next Nav */}
    <PrevNextNav year={y} week={week} onPickWeek={onPickWeek} />
  </>
) : null}


    {/* Prev/Next Nav */}
    <PrevNextNav year={y} week={week} onPickWeek={onPickWeek} />
  </>
) : null}


    {/* Prev/Next Nav */}
    <PrevNextNav year={y} week={week} onPickWeek={onPickWeek} />
  </>
) : null}
    </section>
  );
}

// Newest write-up — bare /weekly-matchup-recaps (navbar link) lands here. Bump when a new week is posted.
const LATEST_RECAP = { year: "2026", week: 14 };

export default function WeeklyMatchupRecaps() {
  const { year: yearParam, week: weekParam } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!yearParam) {
      navigate(`/weekly-matchup-recaps/${LATEST_RECAP.year}/week/${LATEST_RECAP.week}`, { replace: true });
    }
  }, [yearParam, navigate]);

  const selectedYear = useMemo(() => {
    const y = yearParam || "2025";
    return YEARS.includes(Number(y)) ? y : "2025";
  }, [yearParam]);

const selectedWeek = useMemo(() => {
  return weekParam ? String(weekParam) : "";
}, [weekParam]);


  const handlePickYear = (y) => {
    navigate(`/weekly-matchup-recaps/${y}`);
  };

  const handlePickWeek = (y, w) => {
    if (w === 17) {
      // Week 17 jumps to your existing champions matchup recap route
      navigate(`/matchup-recap/${y}`);
    } else {
      navigate(`/weekly-matchup-recaps/${y}/week/${w}`);
    }
  };

// 🔑 Build a unique comments key for Giscus
const pageKey = selectedWeek
  ? `weekly-${selectedYear}-week-${selectedWeek}`
  : selectedYear
  ? `weekly-${selectedYear}`
  : "weekly-recaps-root";


  return (
    <div className="recap-wrapper content-wrapper">
      <header className="recap-header">
        <h1>Weekly Recaps</h1>
        <p className="recap-sub">
          Put your dick away, then pick a year, then a week, then laugh at the carnage.
        </p>
      </header>

      <YearButtons activeYear={selectedYear} onPick={handlePickYear} />
      <YearlyRecap year={selectedYear} week={selectedWeek} onPickWeek={handlePickWeek} />

      {/* 💬 Shit Talk for this exact year/week */}
    </div>
  );
}
