import hero from "./assets/hero.jpg"
import g1 from "./assets/g1.jpg";
import g2 from "./assets/g2.jpg";
import g3 from "./assets/g3.jpg";
import g4 from "./assets/g4.jpg";
import g5 from "./assets/g5.jpg";
import g6 from "./assets/g6.jpg";
import g7 from "./assets/g7.jpeg";
import g8 from "./assets/g8.jpg";
import music from "./assets/Gratitude.mp3";
//   import p1 from "./assets/p1.jpg";  then  photos: [p1, ...]
const C = {
  a: "Tina",
  b: "Vincent",
  hero: hero, 
  date: "2027-03-20T13:00:00",
  dateText: "Saturday, 20th March 2027 · 1:00 PM",
  welcome:
    "With joyful hearts, we invite you to celebrate the beginning of our forever. Your love and presence mean the world to us.",
  video: "https://youtu.be/GBfEosJ5-AU?si=REoccs_d27_C16ku",
  music: music,
  mapLink: "https://maps.app.goo.gl/B9qR2jdfadpZH7De7?g_st=aw",
  story: [
    ["2022 · We met", "It started with a chance meeting at church, made possible because she happened to be friends with a friend of mine."],
    ["April 2026 · First “I love you”", "On a Sunday evening at the dawn of the year, I asked her to walk beside me forever—and she said yes."],
    ["Oct 2026 · The proposal", "He asked, she said yes, and the rest is history."],
  ],
  venue: "Osin Olatunji Street, Ita-Elepa, Off Asa-Dam rd",
  addr: "Ilorin",
  prog: [
    ["8:00 AM", "Traditional Engagement Ceremony"],
    ["1:00 PM", "Church Ceremony"],
    ["3:00 PM", "Cocktail & photos"],
    
  ],
  photos: [g1, g2, g3, g4, g5, g6, g7, g8],
  dress: "Elegant formal · Colours of the day",
 colors: [
  { name: "Burgundy", hex: "#800020" },
  { name: "Beige", hex: "#e8d5b5" },
  { name: "Ivory", hex: "#faf6f6" },
  { name: "Gold", hex: "#d4af37" },
],
  dressPics: [], // [her, him]
  gift: "Your love is enough, but if you wish to bless us further:",
acct: [
  "0255521876 · GTBank · Omotayo Vincent",
  "1380987097 · Access Bank · Adeleye Ayobami Tina",
],  
rsvpEmbed: "https://docs.google.com/forms/d/e/1FAIpQLScSGCZQynpGpqxqMwCqtMh3_8mXuwxwhzgRJu3kGRABgc_wAA/viewform?embedded=true",
  rsvpBy: "Kindly respond by 10th February 2027",
  quiz: [
    ["Where did we first meet?", ["A party", "Church", "School", "Online"], 1],
    ["Who said “I love you” first?", ["Tina", "Vincent"], 1],
    ["Our favourite thing to do together?", ["Read", "Cook", "Watch movies", "Dance"], 0],
  ],
};
export default C;
