<script setup>
import { Scissors, Leaf, Mountain } from "lucide-vue-next"

const services = [
  {
    icon: Mountain,
    title: "Telektisztítás",
    desc: "Meredek vagy nehezen megközelíthető telkek gépi tisztítása Budapest és környéke területén.",
  },
  {
    icon: Scissors,
    title: "Bozótirtás",
    desc: "Sűrű aljnövényzet, cserjék, nád és magas fű kezelése távirányítású géppel.",
  },
  {
    icon: Leaf,
    title: "Zöldhulladék kezelése",
    desc: "A munka során keletkező zöldhulladék elszállításáról vagy helyszíni kezeléséről egyeztessünk az ajánlatkéréskor.",
  },
]

</script>

<template>
<section id="services" class="py-24 lg:py-32" style="background: #1A1A1A">
  <div class="max-w-[1200px] mx-auto px-6">

    <!-- Header -->
    <div class="text-center mb-16">
      <div class="inline-flex items-center gap-2 mb-4">
        <div class="h-px w-6" style="background: #3FA34D"></div>
        <span class="text-sm font-semibold tracking-widest uppercase" style="color:#3FA34D; font-family: 'Inter', sans-serif">
          Szolgáltatásaink
        </span>
        <div class="h-px w-6" style="background: #3FA34D"></div>
      </div>
      <h2 class="text-white uppercase" style="font-family:'Barlow Condensed',sans-serif; font-size:clamp(32px,4vw,52px); font-weight:800;line-height:1.1;">
        Teljes körű <span style="color:#3FA34D">területkezelés</span>
      </h2>
    </div>

    <!-- Service Cards -->
    <div class="grid md:grid-cols-3 gap-6">
      <div
        v-for="(service, i) in services"
        :key="i"
        class="group relative p-7 rounded-2xl transition-colors duration-300 hover:border-[#3FA34D]/50"
        style="background: rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); box-shadow:0 4px 20px rgba(0,0,0,0.15);"
      >
        <div
          class="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
          style="background: rgba(63,163,77,0.12); border:1px solid rgba(63,163,77,0.2);"
        >
          <component :is="service.icon" :size="26" :stroke-width="1.5" style="color:#3FA34D"/>
        </div>
        <h3 class="text-white mb-3" style="font-family:'Barlow Condensed',sans-serif;font-size:24px;font-weight:700;">
          {{ service.title }}
        </h3>
        <p class="text-gray-400 mb-6" style="font-family:'Inter',sans-serif;font-size:14px;line-height:1.65;">
          {{ service.desc }}
        </p>
        <div class="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
             style="background: linear-gradient(90deg, transparent, #3FA34D, transparent)">
        </div>
      </div>
    </div>

  </div>
</section>
</template>
