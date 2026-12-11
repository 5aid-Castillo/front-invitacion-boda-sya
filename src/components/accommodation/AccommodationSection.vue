<script setup lang="ts">
import leavesIcon from '../../assets/nature_leaves_14.svg'
interface Accommodation {
  name: string
  mapUrl?: string
}
interface Props {
  sectionId?: string
  eyebrow?: string
  title?: string
  description?: string
  accommodations?: Accommodation[]
}

withDefaults(defineProps<Props>(), {
  sectionId: 'accommodation',
  eyebrow: 'Para nuestros invitados',
  title: 'Hospedaje',
  description:
    'Si vienes de fuera, hemos seleccionado algunas opciones de hospedaje para que disfrutes de tu estancia con nosotros.',
  accommodations: () => [
  {
    name: 'Hotel Principal',
   
    mapUrl: '',
  },
  {
    name: 'Hotel Boutique',
    
    mapUrl: '',
  },
  {
    name: 'Hotel Familiar',
    mapUrl: '',
  },
],
})
</script>

<template>
  <section
    :id="sectionId"
    class="accommodation"
    aria-labelledby="accommodation-title"
  >
    <div class="accommodation__inner">
      <header class="accommodation__header">
        <p class="accommodation__eyebrow" v-reveal="{ direction: 'up', delay: 900 }">
          {{ eyebrow }}
        </p>

        <h2
          id="accommodation-title"
          class="accommodation__title" v-reveal="{ direction: 'up', delay: 1100 }"
        >
          {{ title }}
        </h2>

        <div class="accommodation__divider" aria-hidden="true" v-reveal="{ direction: 'up', delay: 1300 }">
           <span class="accommodation-ornament__line" />
           <span class="hero-divider__leaves">
          <img
            :src="leavesIcon"
            alt=""
          />
          </span>
          <span class="accommodation-ornament__line" />
        </div>

        <p class="accommodation__description" v-reveal="{ direction: 'up', delay: 900 }">
          {{ description }}
        </p>
      </header>

      <div
        v-if="accommodations.length"
        class="accommodation__grid" v-reveal="{ direction: 'up', delay: 900 }"
      >
        <article
          v-for="(accommodation, index) in accommodations"
          :key="`${accommodation.name}-${index}`"
          class="accommodation-card"
        >
          <div
            class="accommodation-card__icon"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 21h18" />
              <path d="M5 21V8h14v13" />
              <path d="M8 8V4h8v4" />
              <path d="M8 12h.01" />
              <path d="M12 12h.01" />
              <path d="M16 12h.01" />
              <path d="M8 16h.01" />
              <path d="M12 16h.01" />
              <path d="M16 16h.01" />
            </svg>
          </div>

          <h3 class="accommodation-card__name">
            {{ accommodation.name }}
          </h3>

         <a
  v-if="accommodation.mapUrl"
  class="accommodation-card__link"
  :href="accommodation.mapUrl"
  target="_blank"
  rel="noopener noreferrer"
  :aria-label="`Ver ubicación de ${accommodation.name} en Google Maps`"
>
  Ver ubicación en Maps

  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.accommodation {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: rgba(169, 154, 130, 0.35);
  --color-card: rgba(255, 255, 255, 0.5);

  padding: clamp(4.5rem, 10vw, 8rem) 1.25rem;
  background:
    radial-gradient(
      circle at 50% 100%,
      rgba(255, 255, 255, 0.8),
      transparent 45%
    ),
    var(--color-ivory-soft);
  color: var(--color-text);
}

.accommodation__inner {
  width: min(100%, 1080px);
  margin: 0 auto;
}

.accommodation__header {
  max-width: 650px;
  margin: 0 auto clamp(2.75rem, 6vw, 4.5rem);
  text-align: center;
}

.accommodation__eyebrow {
  margin: 0 0 0.9rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.accommodation__title {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.6rem, 6vw, 4.6rem);
  font-weight: 400;
  line-height: 0.95;
}

.accommodation__divider {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 180px;
  margin: 1.75rem auto;
}
.accommodation-divider__line {
  display: block;

  width: clamp(2.5rem, 8vw, 5rem);
  height: 1px;

  background: var(--color-border);
}
.accommodation-ornament__line {
  display: block;

  width: clamp(3rem, 12vw, 7rem);
  height: 1px;

  background: var(--color-border);
}



.accommodation__divider-icon {
  color: var(--color-accent);
  font-size: 0.75rem;
}

.accommodation__description {
  max-width: 520px;
  margin: 0 auto;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.82rem;
  font-weight: 300;
  line-height: 1.9;
}

.accommodation__grid {
    display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
  width: 100%;
  max-width: 850px;
  margin: 0 auto;
}

.accommodation-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2.5rem 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background: var(--color-card);
  box-shadow:
    0 1.5rem 3rem rgba(74, 68, 61, 0.045),
    0 0.25rem 0.75rem rgba(74, 68, 61, 0.025);
  text-align: center;
}

.accommodation-card__icon {
  display: grid;
  width: 3.5rem;
  height: 3.5rem;
  margin-bottom: 1.5rem;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-accent);
}

.accommodation-card__icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.accommodation-card__name {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 2rem;
  font-weight: 400;
  line-height: 1.1;
}

.accommodation-card__description {
  margin: 1rem 0 1.5rem;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  font-weight: 300;
  line-height: 1.8;
}

.accommodation-card__details {
  width: 100%;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(169, 154, 130, 0.2);
}

.accommodation-card__details p {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  margin: 0.7rem 0;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 300;
  line-height: 1.6;
}

.accommodation-card__details svg {
  flex: 0 0 auto;
  width: 0.9rem;
  height: 0.9rem;
  margin-top: 0.15rem;
  color: var(--color-accent);
}

.accommodation-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1.75rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
  transition: gap 180ms ease, color 180ms ease;
}

.accommodation-card__link svg {
  width: 0.9rem;
  height: 0.9rem;
}

.accommodation-card__link:hover {
  gap: 0.65rem;
  color: var(--color-text);
}

.accommodation-card__link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 5px;
}

@media (max-width: 850px) {
  .accommodation__grid {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
}

@media (max-width: 600px) {
  .accommodation {
    padding: 4rem 1rem;
  }

  .accommodation-card {
    padding: 2.25rem 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .accommodation-card__link {
    transition: none;
  }
}
</style>