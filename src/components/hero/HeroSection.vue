<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface Props {
  coupleNames?: string
  weddingDate?: string
  subtitle?: string
  imageUrl?: string
  nextSectionId?: string
}

const props = withDefaults(defineProps<Props>(), {
  coupleNames: 'Sebastián  &  América',
  weddingDate: '10 de abril de 2027',
  subtitle: 'Nos vamos a casar',
  imageUrl: '',
  nextSectionId: 'invitation',
})

const heroImage = computed(() => {
  return (
    props.imageUrl ||
    new URL('../../assets/image01.jpeg', import.meta.url).href
  )
})

//const isDateHidden = ref(false)
const isArrowHidden = ref(false)

let handleScroll: (() => void) | null = null

const updateDateVisibility = () => {
  const hero = document.querySelector('.hero-section')

  if (!hero) return

  const rect = hero.getBoundingClientRect()
  const heroHeight = hero.clientHeight

  /*
   * Calculamos cuánto ha avanzado el usuario dentro del Hero.
   *
   * 0%  → inicio del Hero
   * 75% → la fecha comienza a desaparecer
   * 100% → Hero completamente fuera de pantalla
   */
  const scrollProgress = Math.min(
    Math.max(-rect.top / heroHeight, 0),
    1,
  )

  isArrowHidden.value = scrollProgress >= 0.50
}

const scrollToNextSection = () => {
  const section = document.getElementById(props.nextSectionId)

  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }
}

onMounted(() => {
  handleScroll = updateDateVisibility

  window.addEventListener('scroll', handleScroll, {
    passive: true,
  })

  updateDateVisibility()
})

onBeforeUnmount(() => {
  if (handleScroll) {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>



<template>
  <section
    class="hero-section"
    aria-labelledby="hero-couple-names" 
  >
    <!-- Imagen principal -->
    <div
      class="hero-background"
      :style="{ backgroundImage: `url(${heroImage})` }"
      aria-hidden="true" v-reveal="{ direction: 'up', delay: 500 }"
    />

    <!-- Capa para mejorar la legibilidad -->
    <div
      class="hero-overlay"
      aria-hidden="true"
    />

    <!-- Decoración sutil -->
    <div
      class="hero-decoration hero-decoration--top"
      aria-hidden="true"
    />

    <div
      class="hero-decoration hero-decoration--bottom"
      aria-hidden="true"
    />

    <!-- Contenido principal -->
    <div class="hero-content">
      <p class="hero-subtitle" v-reveal="{ direction: 'up', delay: 700 }">
        {{ subtitle }} 
      </p>

      <div
        class="hero-divider"
        aria-hidden="true" v-reveal="{ direction: 'up', delay: 700 }"
      >
        <span class="hero-divider__line" />

        <!-- Corazón transparente -->
        <span class="hero-divider__heart">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
              stroke="currentColor"
              stroke-width="1.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>

        <span class="hero-divider__line" />
      </div>

      <h1
  id="hero-couple-names"
  class="hero-names"
  v-reveal="{ direction: 'up', delay: 1000 }"
>
  <span>Sebastián</span>
  <span class="hero-names__ampersand">&</span>
  <span>América</span>
</h1>

      <p
        class="hero-date" v-reveal="{ direction: 'up', delay: 1200 }"
      >
        {{ weddingDate }}
      </p>
    </div>

    <!-- Indicador para continuar -->
    <button
      class="hero-scroll-button"
      type="button"
      aria-label="Continuar con la invitación"
      @click="scrollToNextSection"
    >
      <span class="hero-scroll-button__text" v-reveal="{ direction: 'down', delay: 2000 }"> 
        Acompáñanos
      </span>

      <span
        class="hero-scroll-button__arrow"
         :class="{ 'hero-scroll-button__arrow--hidden': isArrowHidden }"
        aria-hidden="true"
      >
        ↓
      </span>
    </button>
  </section>
</template>

<style scoped>
/* =====================================================
   Variables locales
   ===================================================== */

.hero-section {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-white: #ffffff;
  --color-white-soft: rgba(255, 255, 255, 0.82);
  --color-overlay: rgba(24, 22, 19, 0.42);
  --color-overlay-bottom: rgba(24, 22, 19, 0.58);

  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100svh;
  overflow: hidden;
  background-color: var(--color-ivory);
  color: var(--color-white);
  text-align: center;
}

/* =====================================================
   Imagen de fondo
   ===================================================== */

.hero-background {
  position: absolute;
  inset: 0;
  z-index: -3;

  background-position: center center;
  background-repeat: no-repeat;

  transform: scale(1.01);
  animation: hero-image-zoom 18s ease-out forwards;
}

/* =====================================================
   Overlays
   ===================================================== */

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: -2;

  background:
    linear-gradient(
      180deg,
      rgba(24, 22, 19, 0.22) 0%,
      var(--color-overlay) 42%,
      var(--color-overlay-bottom) 100%
    );
}

/* =====================================================
   Decoraciones
   ===================================================== */

.hero-decoration {
  position: absolute;
  z-index: -1;
  width: 22rem;
  height: 22rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 50%;
  pointer-events: none;
}

.hero-decoration--top {
  top: -13rem;
  right: -8rem;
}

.hero-decoration--bottom {
  bottom: -15rem;
  left: -10rem;
}

/* =====================================================
   Contenido
   ===================================================== */

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(90%, 62rem);
  padding: 2rem 1.5rem;
/*   animation: hero-content-reveal 1.2s ease-out both; */
}

.hero-subtitle {
  margin: 0;
  color: var(--color-white-soft);
  font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(0.65rem, 1.4vw, 0.85rem);
  font-weight: 400;
  letter-spacing: 0.34em;
  line-height: 1.8;
  text-transform: uppercase;
}

/* =====================================================
   Separador
   ===================================================== */

.hero-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  margin: 1.75rem 0 1.5rem;
}

.hero-divider__line {
  display: block;
  width: clamp(2.5rem, 8vw, 5.5rem);
  height: 1px;
  background: rgba(255, 255, 255, 0.62);
}

/* Corazón transparente / delineado */
.hero-divider__heart {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.9);
}

.hero-divider__heart svg {
  display: block;
  width: 1.25rem;
  height: 1.25rem;
}

/* =====================================================
   Nombres
   ===================================================== */

.hero-names {
  margin: 0;
  color: var(--color-white);
  font-family:
    'Cormorant Garamond',
    Georgia,
    'Times New Roman',
    serif;
  font-size: clamp(3.5rem, 10vw, 8rem);
  font-weight: 400;
  letter-spacing: 0.015em;
  line-height: 0.95;
  text-wrap: balance;
    display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.05em;
}
.hero-names__ampersand {
  font-size: 0.55em;
  font-style: italic;
  line-height: 1.1;
}
/* =====================================================
   Fecha
   ===================================================== */

.hero-date {
  margin: 2rem 0 0;
  color: var(--color-white);
  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;
  font-size: clamp(0.75rem, 1.8vw, 1rem);
  font-weight: 400;
  letter-spacing: 0.28em;
  line-height: 1.8;
  text-transform: uppercase;

/*   opacity: 1;
  transform: translateY(0);

  transition:
    opacity 0.7s ease,
    transform 0.7s ease; */
}

/*
 * Cuando el usuario llega al 75% del Hero,
 * la fecha desaparece suavemente.
 */
.hero-scroll-button__arrow--hidden {
  opacity: 0;
  transform: translateY(-0.75rem);
  pointer-events: none;
}

/* =====================================================
   Botón de scroll
   ===================================================== */

.hero-scroll-button {
  position: absolute;
  bottom: clamp(1.5rem, 4vw, 2.75rem);
  left: 50%;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;

  padding: 0.75rem 1rem;

  border: 0;
  background: transparent;
  color: var(--color-white-soft);

  cursor: pointer;

  transform: translateX(-50%);

  transition:
    color 0.3s ease,
    transform 0.3s ease;
}

.hero-scroll-button:hover {
  color: var(--color-white);
  transform: translateX(-50%) translateY(-4px);
}

.hero-scroll-button:focus-visible {
  outline: 2px solid var(--color-white);
  outline-offset: 4px;
}

.hero-scroll-button__text {
  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;
  font-size: 0.62rem;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1.5;
  text-transform: uppercase;
  white-space: nowrap;
}

.hero-scroll-button__arrow {
  display: block;
  font-family: Georgia, serif;
  font-size: 1.35rem;
  font-weight: 300;
  line-height: 1;
  animation: hero-arrow-bounce 2s ease-in-out infinite;
}

/* =====================================================
   Animaciones
   ===================================================== */

/* @keyframes hero-image-zoom {
  from {
    transform: scale(1.01);
  }

  to {
    transform: scale(1.02);
  }
}

@keyframes hero-content-reveal {
  from {
    opacity: 0;
    transform: translateY(1.5rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes hero-arrow-bounce {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(0.35rem);
  }
} */

/* =====================================================
   Tablet
   ===================================================== */

@media (max-width: 768px) {
  .hero-content {
    padding: 2rem 1.25rem;
  }

  .hero-subtitle {
    letter-spacing: 0.24em;
  }

  .hero-divider {
    margin: 1.5rem 0 1.25rem;
  }

  .hero-divider__heart {
    width: 1.7rem;
    height: 1.7rem;
  }

  .hero-divider__heart svg {
    width: 1.1rem;
    height: 1.1rem;
  }

  .hero-date {
    margin-top: 1.5rem;
    letter-spacing: 0.2em;
  }

  .hero-decoration {
    width: 17rem;
    height: 17rem;
  }
}

/* =====================================================
   Móvil
   ===================================================== */

@media (max-width: 480px) {
  .hero-background {
    background-size: cover;
  }

  .hero-section {
    min-height: 100svh;
  }

  .hero-content {
    width: 100%;
    padding: 1.5rem 1rem 5rem;
  }

  .hero-subtitle {
    max-width: 18rem;
    font-size: 0.62rem;
    letter-spacing: 0.2em;
    line-height: 1.7;
  }

  .hero-divider {
    gap: 0.6rem;
    margin: 1.35rem 0 1.15rem;
  }

  .hero-divider__line {
    width: 2.5rem;
  }

  .hero-divider__heart {
    width: 1.4rem;
    height: 1.4rem;
  }

  .hero-divider__heart svg {
    width: 0.95rem;
    height: 0.95rem;
  }

  .hero-names {
    font-size: clamp(3rem, 15vw, 4.5rem);
    line-height: 0.98;
  }

  .hero-date {
    max-width: 18rem;
    font-size: 0.68rem;
    letter-spacing: 0.16em;
    line-height: 1.8;
  }

  .hero-scroll-button {
    bottom: 1.25rem;
  }

  .hero-scroll-button__text {
    font-size: 0.55rem;
    letter-spacing: 0.14em;
  }

  .hero-decoration {
    width: 13rem;
    height: 13rem;
  }

  .hero-decoration--top {
    top: -8rem;
    right: -6rem;
  }

  .hero-decoration--bottom {
    bottom: -9rem;
    left: -7rem;
  }
}

/* =====================================================
   Usuarios que prefieren menos movimiento
   ===================================================== */

@media (prefers-reduced-motion: reduce) {
  .hero-background,
  .hero-content,
  .hero-scroll-button__arrow {
    animation: none;
  }

  .hero-scroll-button,
  .hero-date {
    transition: none;
  }
}
</style>