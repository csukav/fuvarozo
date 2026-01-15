"use client"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
const stats = [
  { label: "Év tapasztalat", value: "15+" },
  { label: "Aktív partner", value: "180" },
  { label: "Ország", value: "18" },
  { label: "Napi jármű", value: "32" },
];

const services = [
  {
    title: "Élő állat szállítás",
    description:
      "Rugalmas kapacitás, dedikált diszpécserek és átlátható kommunikáció minden fuvarhoz.",
    badge: "24/7 monitoring",
  },
  {
    title: "Reptéri transzfer",
    description:
      "Kétzónás hűtőraktér, HACCP naplózás és gyógyszeripari validáció igény szerint.",
    badge: "GDP ready",
  },
  {
    title: "Buszfuvarozás",
    description:
      "Európa-szerte 12-24 órás kézbesítés könnyű haszonjárművekkel és sofőrpárokkal.",
    badge: "<= 24h",
  },
];

const fleet = [
  {
    title: "Megújult nyerges flotta",
    detail: "25 db Euro 6 DAF és Volvo, 24 t hasznos teherrel",
    metrics: "Hosszú távú fuvarszerződések",
  },
  {
    title: "Dobozos furgon hálózat",
    detail: "18 m³, emelőhátfal és ADR felszereltség",
    metrics: "Gyors határátlépés",
  },
  {
    title: "Hűtős félpótkocsik",
    detail: "-25 °C-ig, kettős hőmérséklet-ellenőrzés",
    metrics: "HACCP megfelelőség",
  },
];

const testimonials = [
  {
    quote:
      "A Dunafreight mindig időben érkezik, a járművek tiszták és a sofőrök felkészültek. Nyugodt szívvel adjuk át a rakományt.",
    name: "Kiss Eszter",
    role: "Supply Chain Manager • Fresh&Go Retail",
  },
  {
    quote:
      "Rugalmasan igazodnak a gyártási ütemünkhöz, és minden kérdésre gyorsan válaszolnak. Igazi partneri hozzáállás.",
    name: "Horváth Márton",
    role: "Logisztikai igazgató • FerroTech",
  },
];

const roadmap = [
  {
    title: "Ajánlat 30 percen belül",
    detail: "Egyszerű, átlátható díjszabás és pontos indulási időpont visszaigazolás.",
  },
  {
    title: "Kapcsolattartó végig",
    detail: "Egyetlen kapcsolattartó intézi a szervezést az ajánlatkéréstől a lerakásig.",
  },
  {
    title: "Rakodás utáni összefoglaló",
    detail: "Fotók és átadás-átvételi jegyzőkönyv 2 órán belül a közös e-mail címre.",
  },
];


export default function Home() {
  const [sliderRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: true,
    },
    [
      (slider) => {
        let timeout: ReturnType<typeof setTimeout>
        let mouseOver = false
        function clearNextTimeout() {
          clearTimeout(timeout)
        }
        function nextTimeout() {
          clearTimeout(timeout)
          if (mouseOver) return
          timeout = setTimeout(() => {
            slider.next()
          }, 2000)
        }
        slider.on("created", () => {
          slider.container.addEventListener("mouseover", () => {
            mouseOver = true
            clearNextTimeout()
          })
          slider.container.addEventListener("mouseout", () => {
            mouseOver = false
            nextTimeout()
          })
          nextTimeout()
        })
        slider.on("dragStarted", clearNextTimeout)
        slider.on("animationEnded", nextTimeout)
        slider.on("updated", nextTimeout)
      },
    ]
  )
  return (
    <div className="relative isolate overflow-hidden text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px]" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Fuvarozó Cégnév
            </p>
          </div>
        </div>
        <div className="hidden gap-6 text-sm font-medium text-slate-300 md:flex">
          <a className="hover:text-white" href="#szolgaltatasok">
            Szolgáltatások
          </a>
          <a className="hover:text-white" href="#referenciak">
            Referenciák
          </a>
          <a className="hover:text-white" href="#flotta">
            Flotta
          </a>
        </div>
        <a
          href="tel:+3612345678"
          className="rounded-full border bg-blue-300  px-6 py-3 text-sm font-semibold text-black transition hover:bg-blue-600 hover:text-slate-900"
        >
          +36 1 234 5678
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]" aria-labelledby="hero-cim">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1
                id="hero-cim"
                className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
              >
                Megbízható fuvarozás Magyarországról Európa kulcspiacaira.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                Családi vállalkozásként személyesen figyelünk minden rakományra. Gondosan karbantartott flotta,
                tapasztalt sofőrök és gyors ügyintézés gondoskodik róla, hogy áruid biztonságban érkezzenek meg.
              </p>
            </div>
          </div>
          <div className="relative bg-transparent">
            <img
              src="/truck-hero.png"
              alt="Dunafreight kamion úton Európában"
              className="rounded-[24px] object-cover"
              width={500}
              height={300}
            />
            <div className="absolute -bottom-4 left-1/2 w-3/4 -translate-x-1/2 transform rounded-lg bg-slate-900/70 p-4 text-center text-sm text-slate-300 backdrop-blur-md">
              Modern nyerges flotta Euro 6 DAF és Volvo járművekkel
            </div>
          </div>
        </section>
        <section id="szolgaltatasok" className="space-y-12">
          <h2 className="text-3xl font-semibold text-white">Szolgáltatásaink</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-xl border border-white/10 bg-slate-900/50 p-6 hover:bg-slate-900/70"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                </div>
                <p className="text-slate-300">{service.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="referenciak" className="space-y-12">
          <h2 className="text-3xl font-semibold text-white">Referenciák</h2>
            <div ref={sliderRef} className="keen-slider">
              <div className="keen-slider__slide number-slide1"><img src="kamion.jpg" /></div>
              <div className="keen-slider__slide number-slide2">2</div>
              <div className="keen-slider__slide number-slide3">3</div>
              <div className="keen-slider__slide number-slide4">4</div>
              <div className="keen-slider__slide number-slide5">5</div>
              <div className="keen-slider__slide number-slide6">6</div>
            </div>
        </section>
        <section id="flotta" className="space-y-12">
          <h2 className="text-3xl font-semibold text-white">Flottánk</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {fleet.map((vehicle) => (
              <div
                key={vehicle.title}
                className="rounded-xl border border-white/10 bg-slate-900/50 p-6 hover:bg-slate-900/70"
              >
                <h3 className="mb-2 text-xl font-semibold text-white">{vehicle.title}</h3>
                <p className="mb-4 text-slate-300">{vehicle.detail}</p>
                <span className="text-sm font-medium text-blue-300">{vehicle.metrics}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-12">
          <h2 className="text-3xl font-semibold text-white">Kapcsolat</h2>
          <div className="kapcsolat flex flex-col gap-6">
            <a href="tel:+3612345678" className="text-lg font-medium text-blue-300 hover:underline">
              Telefon: +36 1 234 5678
            </a>
            <a href="mailto:info@asd.com" className="text-lg font-medium text-blue-300 hover:underline">
              Email: info@asd.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Dunafreight Logistics</span>
          <span>HU/EU fuvarengedély • ISO 9001 &amp; 14001</span>
        </div>
      </footer>
    </div>
  );
}
