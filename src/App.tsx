import { useEffect, useLayoutEffect, useRef } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  AnimatedText,
  ContactButton,
  FadeIn,
  LiveProjectButton,
  Magnet,
} from "./components";
import { projects, type Project } from "./projects";

// Replace with the 21 gallery URLs when available.
const marqueeImages = [
  "/work1.webp",
  "/work5.webp",
  "/work9.webp",
  "/work3.webp",
  "/work7.webp",
  "/work4.webp",
  "/work8.webp",
  "/work2.webp",
  "/work6.webp",
  "/work3.webp",
  "/work8.webp",
  "/work6.webp",
  "/work2.webp",
  "/work7.webp",
  "/work4.webp",
  "/work8.webp",
  "/work1.webp",
  "/work5.webp",
  "/work9.webp",
  "/work3.webp",
  "/work5.webp",
];
const services = [
  [
    "Сайты с 3D-анимацией",
    "Современные сайты для бизнеса с 3D-графикой и плавными анимациями, которые выделяют бренд и привлекают клиентов.",
  ],
  [
    "Автоматизация заявок",
    "Приём и обработка заявок из Telegram, WhatsApp и MAX: уведомления, CRM-интеграции и автоответы без ручной работы.",
  ],
  [
    "Telegram-боты",
    "Разработка ботов под задачи бизнеса: запись, каталоги, оплата, поддержка клиентов и рассылки.",
  ],
  [
    "Веб-дизайн",
    "Чистый, современный дизайн с вниманием к композиции, типографике и удобству пользователя (UI/UX).",
  ],
  [
    "Разработка на заказ",
    "Фронтенд и интерактивные интерфейсы на HTML, CSS, JavaScript, TypeScript и React под ваши задачи.",
  ],
];
const about =
  "Я 3D-разработчик и UI/UX-инженер с пятилетним опытом. Пишу на HTML, CSS, JavaScript, TypeScript и других технологиях. Создаю сайты с 3D-анимацией для бизнеса, автоматизирую приём заявок из Telegram, WhatsApp и MAX, делаю Telegram-ботов и веб-дизайн. Давайте создадим что-то невероятное вместе!";
const decorations = [
  [
    "moon_icon",
    "top-[4%] left-[1%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]",
    0.1,
    -80,
  ],
  [
    "p59_1",
    "bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]",
    0.25,
    -80,
  ],
  [
    "lego_icon-1",
    "top-[4%] right-[1%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]",
    0.15,
    80,
  ],
  [
    "Group_134-1",
    "bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]",
    0.3,
    80,
  ],
] as const;
const sectionPadding =
  "px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]";
const heading =
  "text-center font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]";
const numberStyle =
  "text-[clamp(3rem,10vw,140px)] leading-none font-black tracking-tight";
const round = "rounded-[40px] sm:rounded-[50px] md:rounded-[60px]";

function HeroSection() {
  const title = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = title.current!;
    const fit = () => {
      el.style.transform = `scaleX(${el.parentElement!.clientWidth / el.offsetWidth})`;
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    observer.observe(el.parentElement!);
    fit();
    return () => observer.disconnect();
  }, []);
  return (
    <section className="relative flex h-screen flex-col overflow-x-clip bg-[#0C0C0C]">
      <FadeIn
        as="nav"
        y={-20}
        className="relative z-30 flex items-center justify-between px-6 pt-6 text-sm font-medium tracking-wider uppercase sm:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]"
      >
        {["Обо мне", "Услуги", "Проекты"].map((label, i) => (
          <a
            key={label}
            className="transition-opacity duration-200 hover:opacity-70"
            href={"#" + ["about", "services", "projects"][i]}
          >
            {label}
          </a>
        ))}
        <ContactButton position="nav" />
      </FadeIn>
      <div className="mt-6 overflow-hidden px-[2.25vw] sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="w-full text-[14vw] leading-none font-black tracking-[-0.013em] whitespace-nowrap uppercase sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
            <span ref={title} className="hero-heading block w-max origin-left">
              Hi, i’m suxless
            </span>
          </h1>
        </FadeIn>
      </div>
      <div className="portrait absolute top-1/2 left-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet>
            <img
              src="/portrait.png"
              width="1450"
              height="1570"
              alt="3D-портрет Suxless"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>
      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[160px] text-[clamp(0.75rem,1.4vw,1.5rem)] leading-snug font-light tracking-wide uppercase sm:max-w-[220px] md:max-w-[260px]"
        >
          3D-разработчик, который создаёт яркие и запоминающиеся проекты
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton position="right" />
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeSection() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current!;
    function update() {
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      Array.from(el.children).forEach((row, i) => {
        const dx = (offset - 200) * (i ? -1 : 1);
        (row as HTMLElement).style.transform = `translateX(${dx}px)`;
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section
      ref={section}
      aria-label="Галерея работ"
      className="flex flex-col gap-3 overflow-hidden bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      {[marqueeImages.slice(0, 11), marqueeImages.slice(11)].map((row, i) => (
        <div
          key={i}
          style={{ marginLeft: -432 * row.length, willChange: "transform" }}
          className="flex w-max gap-3"
        >
          {[...row, ...row, ...row].map((src, j) => (
            <img
              key={j}
              loading="lazy"
              src={src}
              alt=""
              className="h-[270px] w-[420px] rounded-2xl object-cover"
            />
          ))}
        </div>
      ))}
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative grid min-h-screen place-items-center px-5 py-20 sm:px-8 md:px-10"
    >
      {decorations.map(([src, style, delay, x]) => (
        <FadeIn
          key={src}
          className={"decoration absolute " + style}
          delay={delay}
          x={x}
          y={0}
          duration={0.9}
        >
          <img src={`/${src}.png`} loading="lazy" alt="" />
        </FadeIn>
      ))}
      <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn y={40}>
          <h2 className={"hero-heading " + heading}>Обо мне</h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text={about} />
          <ContactButton />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className={"bg-white text-[#0C0C0C] " + sectionPadding}
    >
      <h2 className={heading + " mb-16 sm:mb-20 md:mb-28"}>Услуги</h2>
      <div className="mx-auto max-w-5xl divide-y divide-[#0C0C0C]/15">
        {services.map(([name, description], i) => (
          <FadeIn
            as="article"
            key={name}
            delay={i * 0.1}
            className="grid grid-cols-[22%_1fr] items-center gap-4 py-8 sm:gap-8 sm:py-10 md:py-12"
          >
            <span className={numberStyle}>0{i + 1}</span>
            <div>
              <h3 className="mb-2 text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase">
                {name}
              </h3>
              <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] leading-relaxed font-light opacity-60">
                {description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  progress,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
}) {
  const total = projects.length;
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.03],
  );
  const [first, second, third] = project.images;
  const imageStyle = "block h-full w-full object-cover " + round;
  return (
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.article
        style={{ scale, top: index * 28 }}
        className={
          "relative origin-top border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 " +
          round
        }
      >
        <div className="mb-5 flex flex-wrap items-center gap-4 sm:gap-8">
          <span className={numberStyle}>{project.number}</span>
          <div className="mr-auto uppercase">
            <p className="text-xs tracking-widest opacity-60 sm:text-base">
              {project.category}
            </p>
            <h3 className="text-[clamp(1rem,2.7vw,3rem)] font-medium">
              {project.name}
            </h3>
          </div>
          <LiveProjectButton url={project.liveUrl} />
        </div>
        <div className="project-grid grid grid-cols-[2fr_3fr] gap-2 sm:gap-4">
          <img className={imageStyle} loading="lazy" src={first} alt="" />
          <img
            className={imageStyle + " row-span-2"}
            loading="lazy"
            src={third}
            alt=""
          />
          <img className={imageStyle} loading="lazy" src={second} alt="" />
        </div>
      </motion.article>
    </div>
  );
}
function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  return (
    <section
      id="projects"
      className={
        "relative z-10 -mt-10 bg-[#0C0C0C] sm:-mt-12 md:-mt-14 " +
        sectionPadding
      }
    >
      <h2 className={"hero-heading mb-16 sm:mb-20 md:mb-28 " + heading}>
        Проекты
      </h2>
      <div ref={ref} className="mx-auto max-w-[1600px]">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            {...{ project, index }}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-[#0C0C0C] text-[#D7E2EA]">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
      </main>
    </MotionConfig>
  );
}
