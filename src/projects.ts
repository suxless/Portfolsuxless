export interface Project {
  number: string;
  name: string;
  category: string;
  liveUrl: string;
  images: [string, string, string];
}
export const projects: Project[] = [
  {
    number: "01",
    name: "У дома — 3D-магазин молока",
    category: "Интернет-магазин · Three.js",
    liveUrl: "projects/store/",
    images: ["store-mobile.webp", "store-hero.webp", "store-desktop.webp"],
  },
  {
    number: "02",
    name: "Audi S3 — конфигуратор автомобиля",
    category: "Конфигуратор · Интерактив",
    liveUrl: "projects/audi/",
    images: ["audi-mobile.webp", "audi-car.webp", "audi-desktop.webp"],
  },
  {
    number: "03",
    name: "Проект скоро",
    category: "Скоро",
    liveUrl: "",
    images: ["work7.webp", "work8.webp", "work9.webp"],
  },
];
