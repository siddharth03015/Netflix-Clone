import m1 from "@/assets/m1.jpg";
import m2 from "@/assets/m2.jpg";
import m3 from "@/assets/m3.jpg";
import m4 from "@/assets/m4.jpg";
import m5 from "@/assets/m5.jpg";
import m6 from "@/assets/m6.jpg";
import m7 from "@/assets/m7.jpg";
import m8 from "@/assets/m8.jpg";

export type Movie = { id: string; title: string; img: string };

const pool: Movie[] = [
  { id: "1", title: "Stanli", img: m1 },
  { id: "2", title: "Neon Alley", img: m2 },
  { id: "3", title: "Caravens of Morag'unn", img: m3 },
  { id: "4", title: "Last Summer", img: m4 },
  { id: "5", title: "Flew Time Carr", img: m5 },
  { id: "6", title: "The Forneer", img: m6 },
  { id: "7", title: "Movie Coviey", img: m7 },
  { id: "8", title: "Lion", img: m8 },
];

const shuffle = (seed: number) => {
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return [...arr, ...arr];
};

export const rows: { title: string; items: Movie[] }[] = [
  { title: "Trending Now", items: shuffle(1) },
  { title: "Continue Watching for You", items: shuffle(2) },
  { title: "Netflix Originals", items: shuffle(3) },
  { title: "Action & Adventure", items: shuffle(4) },
  { title: "Critically Acclaimed", items: shuffle(5) },
  { title: "New Releases", items: shuffle(6) },
];
