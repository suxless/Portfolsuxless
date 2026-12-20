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
    name: "Проект скоро",
    category: "Скоро",
    liveUrl: "",
    images: ["/work1.webp", "/work2.webp", "/work3.webp"],
  },
  {
    number: "02",
    name: "Проект скоро",
    category: "Скоро",
    liveUrl: "",
    images: ["/work4.webp", "/work5.webp", "/work6.webp"],
  },
  {
    number: "03",
    name: "Проект скоро",
    category: "Скоро",
    liveUrl: "",
    images: ["/work7.webp", "/work8.webp", "/work9.webp"],
  },
];
