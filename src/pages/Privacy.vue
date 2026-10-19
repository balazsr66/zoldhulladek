<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-black text-white">
    <header class="border-b border-white/10 bg-[#090b09]">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
        <RouterLink to="/" class="text-xl font-bold tracking-tight text-white sm:text-2xl">
          ÖKO<span class="text-[#3FA34D]">RENDSZER</span>
        </RouterLink>
        <RouterLink to="/" class="rounded-lg border border-white/15 px-4 py-2 text-sm text-gray-200 transition hover:border-[#3FA34D] hover:text-white">
          Vissza a főoldalra
        </RouterLink>
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <div class="mb-8 border-b border-[#3FA34D]/30 pb-7">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#86efac]">ÖkoRendszer · Adatkezelés</p>
        <h1 class="text-3xl font-bold leading-tight sm:text-4xl">Adatvédelmi tájékoztató</h1>
        <p class="mt-4 max-w-3xl leading-7 text-gray-300">
          Ez a tájékoztató bemutatja, hogyan kezeljük a zoldhulladek.com oldalon küldött ajánlatkérések,
          a közvetlen kapcsolatfelvétel és az oldal működtetése során érkező személyes adatokat.
        </p>
      </div>

      <div class="space-y-10 text-[15px] leading-7 text-gray-300">
        <section aria-labelledby="controller">
          <h2 id="controller" class="mb-4 text-2xl font-bold text-white">1. Ki kezeli az adatokat?</h2>
          <div class="rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <dl class="grid gap-3 sm:grid-cols-[220px_1fr]">
              <dt class="font-semibold text-gray-100">Adatkezelő neve</dt>
              <dd>ÖkoRendszer Kft.</dd>
              <dt class="font-semibold text-gray-100">Székhely / postacím</dt>
              <dd>
                1164 Budapest, Cukornád u. 63/2.
              </dd>
              <dt class="font-semibold text-gray-100">Cégjegyzékszám / nyilvántartási szám</dt>
              <dd>01-09-960074 (Fővárosi Törvényszék Cégbírósága)</dd>
              <dt class="font-semibold text-gray-100">Adószám</dt>
              <dd>23322428-2-42</dd>
              <dt class="font-semibold text-gray-100">Kapcsolat</dt>
              <dd>
                A weboldalon jelenleg megadott elérhetőség:
                <a href="mailto:okorendszer@gmail.com" class="text-[#86efac] underline underline-offset-2">okorendszer@gmail.com</a>,
                <a href="tel:+36209731980" class="text-[#86efac] underline underline-offset-2">+36 20 973 1980</a>.
              </dd>
            </dl>
          </div>
        </section>

        <section aria-labelledby="quote-request">
          <h2 id="quote-request" class="mb-4 text-2xl font-bold text-white">2. Ajánlatkérés az űrlapon</h2>
          <p>
            Az űrlap a nevedet, telefonszámodat, e-mail-címedet és az üzenetben megadott adatokat kéri be.
            Ezeket azért kezeljük, hogy megválaszoljuk a megkeresést és – kérésedre – előkészítsük az ajánlatot.
          </p>
          <ul class="mt-4 list-disc space-y-2 pl-6 marker:text-[#3FA34D]">
            <li><strong class="text-gray-100">Adatszolgáltatás:</strong> a csillaggal jelölt mezők szükségesek ahhoz, hogy az ajánlatkérésre válaszolni tudjunk.</li>
          </ul>
          <p class="mt-4">
            Az űrlap a weboldal <code class="rounded bg-white/10 px-1.5 py-0.5 text-sm">/api/contact</code> végpontjára küldi az adatokat.
            A szerver e-mailben továbbítja az ajánlatkérést a vállalkozás beállított fogadó címére a Resend szolgáltatásán keresztül;
            a válaszüzenetek az érdeklődő e-mail-címére címezhetők.
          </p>
        </section>

        <section aria-labelledby="direct-contact">
          <h2 id="direct-contact" class="mb-4 text-2xl font-bold text-white">3. Telefonos és e-mailes megkeresések</h2>
          <p>
            Ha telefonon vagy e-mailben keresel minket, a megkeresés megválaszolásához kezeljük az általad megadott
            kapcsolati adatokat és az üzenet tartalmát.
          </p>
        </section>

        <section aria-labelledby="processors">
          <h2 id="processors" class="mb-4 text-2xl font-bold text-white">4. Kik kaphatják meg az adatokat?</h2>
          <p>A kódban az alábbi szolgáltatások működnek közre:</p>
          <ul class="mt-3 list-disc space-y-2 pl-6 marker:text-[#3FA34D]">
            <li><strong class="text-gray-100">Vercel:</strong> a weboldal tárhelye és az ajánlatkérő API futtatási környezete; a Vercel Web Analytics adatfeldolgozása is itt történik, ha a szolgáltatás engedélyezett.</li>
            <li><strong class="text-gray-100">Resend:</strong> az ajánlatkérések e-mailes továbbítása.</li>
          </ul>
          <p class="mt-3">
            Az ajánlatkéréshez hozzáférhet az adatkezelő azon munkatársa vagy közreműködője, akinek ez a válaszadáshoz szükséges.
          </p>
        </section>

        <section aria-labelledby="site-tech">
          <h2 id="site-tech" class="mb-4 text-2xl font-bold text-white">5. Sütik, analitika, videók és külső oldalak</h2>
          <ul class="list-disc space-y-3 pl-6 marker:text-[#3FA34D]">
            <li>
              A projekt tartalmazza a Vercel Web Analytics integrációját. Adatküldés csak az Analytics Vercel Dashboardon történő engedélyezése és az új verzió élesítése után indul.
              A Vercel tájékoztatója szerint a szolgáltatás nem használ harmadik féltől származó sütit; a látogatói munkamenetet a kérésből képzett hash alapján, legfeljebb 24 órán át kezeli.
              Az eseményekhez többek között az oldal útvonala/URL-je, hivatkozó oldala, időpontja, eszköz- és böngészőjellemzők, valamint hozzávetőleges földrajzi adatok társulhatnak.
              Részletek a <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer" class="text-[#86efac] underline underline-offset-2">Vercel Web Analytics adatvédelmi tájékoztatójában</a>.
            </li>
            <li>A videógaléria videófájljai a weboldalról töltődnek be; külső videóbeágyazás nem található.</li>
            <li>A Facebook-, Instagram- és TikTok-ikonok külső oldalakra mutató hivatkozások. Ezeket csak megnyitásukkor hagyod el, az adott platform saját adatkezelési szabályai szerint.</li>
            <li>A tárhelyszolgáltatás működése technikai naplózással járhat.</li>
          </ul>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights" class="mb-4 text-2xl font-bold text-white">6. Milyen jogaid vannak?</h2>
          <p>A jogszabályi feltételek fennállása esetén kérheted:</p>
          <ul class="mt-3 list-disc space-y-2 pl-6 marker:text-[#3FA34D]">
            <li>tájékoztatást és hozzáférést a rólad kezelt adatokhoz;</li>
            <li>pontatlan adataid helyesbítését, illetve adataid törlését;</li>
            <li>az adatkezelés korlátozását;</li>
            <li>az adathordozhatóságot, ha ennek jogszabályi feltételei fennállnak;</li>
            <li>tiltakozhatsz a jogos érdeken alapuló adatkezelés ellen;</li>
            <li>hozzájárulás alapján kezelt adatnál bármikor visszavonhatod a hozzájárulást; ez nem érinti a visszavonás előtti adatkezelés jogszerűségét.</li>
          </ul>
          <p class="mt-3">
            Kérelmedet a fenti adatkezelői elérhetőségen nyújthatod be. Az adatkezelő a kérelmet a GDPR szabályai szerint kezeli;
            szükség esetén az azonosságod igazolását kérheti. Ha szerinted az adatkezelés sérti a jogaidat, panaszt tehetsz a
            <a href="https://www.naih.hu/ugyfelszolgalat-kapcsolat" target="_blank" rel="noopener noreferrer" class="text-[#86efac] underline underline-offset-2">Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH)</a>
            (1055 Budapest, Falk Miksa utca 9–11.; ugyfelszolgalat@naih.hu), vagy bírósághoz fordulhatsz.
          </p>
        </section>
      </div>
    </main>

    <footer class="border-t border-white/10 bg-[#090b09]">
      <div class="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-6 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>ÖkoRendszer</span>
        <RouterLink to="/" class="text-[#86efac] hover:text-white">Vissza a főoldalra</RouterLink>
      </div>
    </footer>
  </div>
</template>
