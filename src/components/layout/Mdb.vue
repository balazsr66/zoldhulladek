<script setup>
import { ArrowRight } from "lucide-vue-next";

// Image és adatok
const machineImage = "/images/mdb-1200.webp";
const machineImageSrcset = "/images/mdb-800.webp 800w, /images/mdb-1200.webp 1200w";

const scrollToContact = () => {
  const el = document.getElementById("contact");
  if (!el) return;

  const headerEl = document.querySelector('[data-site-header="true"]');
  const headerHeight = headerEl instanceof HTMLElement ? headerEl.getBoundingClientRect().height : 70;
  const offset = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12;

  window.scrollTo({ top: offset, behavior: "smooth" });
};
</script>

<template>
  <section id="machine" class="py-24 lg:py-32 relative overflow-hidden" :style="{ background: '#0F1A12' }">
    <!-- Background pattern -->
    <div class="absolute inset-0 opacity-5"
      :style="{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(63,163,77,0.3) 80px, rgba(63,163,77,0.3) 81px), repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(63,163,77,0.3) 80px, rgba(63,163,77,0.3) 81px)' }"
    />
    <!-- Glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
      :style="{ background: 'radial-gradient(circle, rgba(63,163,77,0.08) 0%, transparent 70%)' }"
    />

    <div class="relative z-10 max-w-[1200px] mx-auto px-6">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 mb-4">
          <div class="h-px w-6" :style="{ background: '#3FA34D' }"></div>
          <span class="text-sm font-semibold tracking-widest uppercase" :style="{ color: '#3FA34D', fontFamily: 'Inter, sans-serif' }">Modern gépi bozótirtás</span>
          <div class="h-px w-6" :style="{ background: '#3FA34D' }"></div>
        </div>
        <h2 class="text-white uppercase mb-4" :style="{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, lineHeight: 1.1 }">
          MDB LV300 <span :style="{ color: '#3FA34D' }">PRO</span>
        </h2>
        <p class="text-gray-400 max-w-xl mx-auto" :style="{ fontFamily: 'Inter, sans-serif', fontSize: '17px', lineHeight: 1.7 }">
          Az MDB LV300 PRO-t távirányítással kezeljük, így munka közben nem kell közvetlenül a gép mellett állni. Hogy az adott területen bevethető-e, azt a terep és a feladat alapján egyeztetjük.
        </p>
      </div>

      <!-- Main layout -->
      <div class="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <!-- Left: Machine image with floating badges -->
        <div class="relative">
          <div class="relative rounded-2xl overflow-hidden" :style="{ boxShadow: '0 0 60px rgba(63,163,77,0.15), 0 20px 60px rgba(0,0,0,0.5)', border: '1px solid rgba(63,163,77,0.2)' }">
            <img
              :src="machineImage"
              :srcset="machineImageSrcset"
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="MDB LV300 PRO professzionális terepkezelő gép"
              width="1200"
              height="675"
              loading="lazy"
              decoding="async"
              class="w-full h-[340px] sm:h-[400px] lg:h-[480px] object-cover object-[30%_50%] lg:object-[22%_50%]"
            />
            <div class="absolute inset-0" :style="{ background: 'linear-gradient(to top, rgba(15,26,18,0.6) 0%, transparent 60%)' }"></div>

          </div>

        </div>

        <!-- Technology -->
        <div>
          <h3 class="text-white mb-4" :style="{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '32px', fontWeight: 700 }">Távirányítású munkagép</h3>
          <p class="text-gray-300 mb-8" :style="{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: 1.7 }">
            Az MDB LV300 PRO gép távirányítással működik, így a kezelő a géptől távolabb irányíthatja a munkát. A helyszín és a feladat alapján egyeztetjük, hogy a gép megfelelő-e az adott területhez.
          </p>

          <!-- Highlights -->
          <div class="flex flex-col gap-3 mb-8">
            <div v-for="(point, i) in [
              'Távirányítású működés',
              'Bozótos és nehezen megközelíthető területekhez',
              'A munkavégzés a helyszín adottságaihoz igazodik'
            ]" :key="i" class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" :style="{ background: 'rgba(63,163,77,0.15)' }">
                <div class="w-2 h-2 rounded-full" :style="{ background: '#3FA34D' }"></div>
              </div>
              <span class="text-gray-300" :style="{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: 1.5 }">{{ point }}</span>
            </div>
            <p
              class="w-fit underline underline-offset-4 decoration-white/30"
              :style="{
                color: '#9CA3AF',
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 500
              }"
            >
              <a href="https://mdbsrl.com/en/green-climber/lv-300-pro/" target="_blank" rel="noopener noreferrer">Tudjon meg többet a gép gyártójánál</a>
            </p>
          </div>

          <a href="#contact" @click.prevent="scrollToContact" class="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-200 hover:scale-105"
            :style="{ background: 'linear-gradient(135deg, #3FA34D, #2d8a3a)', fontFamily: 'Inter, sans-serif', fontSize: '16px', boxShadow: '0 8px 32px rgba(63,163,77,0.3)' }">
            Kapcsolatfelvétel
            <ArrowRight size="18"/>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
