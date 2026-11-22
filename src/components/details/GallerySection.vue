<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface GalleryImage {
  src: string
  alt?: string
}

interface Props {
  sectionId?: string
  eyebrow?: string
  title?: string
  description?: string
  images?: GalleryImage[]
}

const props = withDefaults(defineProps<Props>(), {
  sectionId: 'gallery',
  eyebrow: 'Nuestros momentos',
  title: 'Un poco de nosotros',
  description:
    'Algunos momentos que hemos compartido y que hoy queremos guardar para siempre.',
  images: () => [],
})

const selectedImageIndex = ref<number | null>(null)

const selectedImage = () => {
  if (selectedImageIndex.value === null) {
    return null
  }

  return props.images[selectedImageIndex.value] ?? null
}

const openImage = (index: number) => {
  selectedImageIndex.value = index
  document.body.style.overflow = 'hidden'
}

const closeImage = () => {
  selectedImageIndex.value = null
  document.body.style.overflow = ''
}

const showPreviousImage = () => {
  if (selectedImageIndex.value === null || props.images.length === 0) {
    return
  }

  selectedImageIndex.value =
    selectedImageIndex.value === 0
      ? props.images.length - 1
      : selectedImageIndex.value - 1
}

const showNextImage = () => {
  if (selectedImageIndex.value === null || props.images.length === 0) {
    return
  }

  selectedImageIndex.value =
    selectedImageIndex.value === props.images.length - 1
      ? 0
      : selectedImageIndex.value + 1
}

const handleKeyboard = (event: KeyboardEvent) => {
  if (selectedImageIndex.value === null) {
    return
  }

  if (event.key === 'Escape') {
    closeImage()
  }

  if (event.key === 'ArrowLeft') {
    showPreviousImage()
  }

  if (event.key === 'ArrowRight') {
    showNextImage()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeyboard)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeyboard)
  document.body.style.overflow = ''
})
</script>

<template>
  <section
    :id="props.sectionId"
    class="gallery-section"
  >
    <div class="gallery-section__container">
      <!-- Encabezado -->
      <header class="gallery-section__header">
        <span class="gallery-section__eyebrow" v-reveal="{ direction: 'up', delay: 900 }">
          {{ props.eyebrow }}
        </span>

        <h2 class="gallery-section__title" v-reveal="{ direction: 'up', delay: 900 }">
          {{ props.title }}
        </h2>

        <p
          v-if="props.description"
          class="gallery-section__description"
          v-reveal="{ direction: 'up', delay: 900 }"
        >
          {{ props.description }}
        </p>
      </header>

      <!-- Galería -->
      <div
        v-if="props.images.length"
        class="gallery-section__grid"
      >
        <button
          v-for="(image, index) in props.images"
          :key="`${image.src}-${index}`"
          class="gallery-section__item"
          :class="`gallery-section__item--${index + 1}`"
          type="button"
          :aria-label="`Ver fotografía ${index + 1}`"
          @click="openImage(index)"
        >
          <img
            :src="image.src"
            :alt="image.alt || `Fotografía ${index + 1}`"
            loading="lazy" v-reveal="{ direction: 'up', delay: 900 }"
          />

          <span class="gallery-section__item-overlay">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <path
                d="M20.5 20.5L17 17"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <path
                d="M11 8V14"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <path
                d="M8 11H14"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </span>
        </button>
      </div>

      <!-- Estado sin imágenes -->
      <div
        v-else
        class="gallery-section__empty"
      >
        <p>
          Próximamente compartiremos algunos de nuestros momentos favoritos.
        </p>
      </div>
    </div>

    <!-- Lightbox -->
    <Transition name="gallery-lightbox">
      <div
        v-if="selectedImage()"
        class="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Vista ampliada de la fotografía"
        @click.self="closeImage"
      >
        <!-- Cerrar -->
        <button
          class="gallery-lightbox__close"
          type="button"
          aria-label="Cerrar fotografía"
          @click="closeImage"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M6 6L18 18"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <path
              d="M18 6L6 18"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </button>

        <!-- Anterior -->
        <button
          class="gallery-lightbox__navigation gallery-lightbox__navigation--previous"
          type="button"
          aria-label="Fotografía anterior"
          @click="showPreviousImage"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <!-- Imagen -->
        <div class="gallery-lightbox__content">
          <img
            :src="selectedImage()?.src"
            :alt="selectedImage()?.alt || 'Fotografía'"
          />

          <span class="gallery-lightbox__counter">
            {{ (selectedImageIndex ?? 0) + 1 }}
            /
            {{ props.images.length }}
          </span>
        </div>

        <!-- Siguiente -->
        <button
          class="gallery-lightbox__navigation gallery-lightbox__navigation--next"
          type="button"
          aria-label="Siguiente fotografía"
          @click="showNextImage"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.gallery-section {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-muted: #746d63;
  --color-accent: #a99a82;

  position: relative;
  padding: 7rem 1.5rem;
  background: var(--color-ivory);
  color: var(--color-text);
}

.gallery-section__container {
  width: min(100%, 1100px);
  margin: 0 auto;
}

/* =====================================================
   Encabezado
   ===================================================== */

.gallery-section__header {
  max-width: 600px;
  margin: 0 auto 3.5rem;
  text-align: center;
}

.gallery-section__eyebrow {
  display: inline-block;
  margin-bottom: 1rem;

  color: var(--color-accent);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  line-height: 1.5;

  text-transform: uppercase;
}

.gallery-section__title {
  margin: 0;

  color: var(--color-text);

  font-family:
    'Cormorant Garamond',
    Georgia,
    'Times New Roman',
    serif;

  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 400;
  line-height: 1;
}

.gallery-section__description {
  max-width: 500px;
  margin: 1.5rem auto 0;

  color: var(--color-muted);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.9;
}

/* =====================================================
   Galería
   ===================================================== */

.gallery-section__grid {
  display: grid;

  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: repeat(3, 220px);

  gap: 0.75rem;
}

.gallery-section__item {
  position: relative;

  min-width: 0;
  min-height: 0;
  padding: 0;
  overflow: hidden;

  border: 0;
  border-radius: 0.75rem;

  background: var(--color-ivory-soft);

  cursor: pointer;
}

.gallery-section__item img {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;

  transition:
    transform 0.6s ease,
    filter 0.6s ease;
}

/*
 * Distribución editorial de las 12 fotografías.
 */

.gallery-section__item--1 {
  grid-column: span 2;
  grid-row: span 2;
}

.gallery-section__item--2 {
  grid-column: span 1;
}

.gallery-section__item--3 {
  grid-column: span 1;
}

.gallery-section__item--4 {
  grid-column: span 1;
}

.gallery-section__item--5 {
  grid-column: span 1;
}

.gallery-section__item--6 {
  grid-column: span 2;
}

.gallery-section__item--7 {
  grid-column: span 1;
}

.gallery-section__item--8 {
  grid-column: span 1;
}

.gallery-section__item--9 {
  grid-column: span 2;
}

.gallery-section__item--10 {
  grid-column: span 1;
}

.gallery-section__item--11 {
  grid-column: span 1;
}

.gallery-section__item--12 {
  grid-column: span 2;
}

/* =====================================================
   Overlay
   ===================================================== */

.gallery-section__item-overlay {
  position: absolute;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(24, 22, 19, 0);

  color: #ffffff;

  opacity: 0;

  transition:
    background-color 0.35s ease,
    opacity 0.35s ease;
}

.gallery-section__item-overlay svg {
  width: 1.5rem;
  height: 1.5rem;

  transform: scale(0.8);

  transition: transform 0.35s ease;
}

.gallery-section__item:hover img {
  transform: scale(1.04);
  filter: brightness(0.86);
}

.gallery-section__item:hover .gallery-section__item-overlay {
  background: rgba(24, 22, 19, 0.18);
  opacity: 1;
}

.gallery-section__item:hover .gallery-section__item-overlay svg {
  transform: scale(1);
}

/* =====================================================
   Estado vacío
   ===================================================== */

.gallery-section__empty {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 12rem;
  padding: 2rem;

  border: 1px solid rgba(169, 154, 130, 0.25);
  border-radius: 1rem;

  background: var(--color-ivory-soft);

  text-align: center;
}

.gallery-section__empty p {
  margin: 0;

  color: var(--color-muted);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.82rem;
  font-weight: 300;
  line-height: 1.8;
}

/* =====================================================
   Lightbox
   ===================================================== */

.gallery-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 3rem 5rem;

  background: rgba(24, 22, 19, 0.94);

  backdrop-filter: blur(8px);
}

.gallery-lightbox__content {
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: min(100%, 1000px);
  height: min(90vh, 850px);
}

.gallery-lightbox__content img {
  display: block;

  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;

  border-radius: 0.5rem;

  object-fit: contain;

  box-shadow:
    0 2rem 4rem rgba(0, 0, 0, 0.25);
}

.gallery-lightbox__counter {
  position: absolute;
  bottom: -2rem;
  left: 50%;

  color: rgba(255, 255, 255, 0.72);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.65rem;
  font-weight: 400;
  letter-spacing: 0.12em;

  transform: translateX(-50%);
}

/* =====================================================
   Botón cerrar
   ===================================================== */

.gallery-lightbox__close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.75rem;
  height: 2.75rem;
  padding: 0;

  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;

  background: rgba(255, 255, 255, 0.06);

  color: #ffffff;

  cursor: pointer;

  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.gallery-lightbox__close svg {
  width: 1.15rem;
  height: 1.15rem;
}

.gallery-lightbox__close:hover {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.14);
}

/* =====================================================
   Navegación
   ===================================================== */

.gallery-lightbox__navigation {
  position: absolute;
  top: 50%;
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 3rem;
  height: 3rem;
  padding: 0;

  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 50%;

  background: rgba(255, 255, 255, 0.06);

  color: #ffffff;

  cursor: pointer;

  transform: translateY(-50%);

  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.gallery-lightbox__navigation svg {
  width: 1.3rem;
  height: 1.3rem;
}

.gallery-lightbox__navigation:hover {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.14);
}

.gallery-lightbox__navigation--previous {
  left: 1.5rem;
}

.gallery-lightbox__navigation--next {
  right: 1.5rem;
}

/* =====================================================
   Animación lightbox
   ===================================================== */

.gallery-lightbox-enter-active,
.gallery-lightbox-leave-active {
  transition: opacity 0.25s ease;
}

.gallery-lightbox-enter-from,
.gallery-lightbox-leave-to {
  opacity: 0;
}

/* =====================================================
   Tablet
   ===================================================== */

@media (max-width: 900px) {
  .gallery-section__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(4, 200px);
  }

  .gallery-section__item--1 {
    grid-column: span 2;
    grid-row: span 2;
  }

  .gallery-section__item--6,
  .gallery-section__item--9,
  .gallery-section__item--12 {
    grid-column: span 2;
  }
}

/* =====================================================
   Móvil
   ===================================================== */

@media (max-width: 600px) {
  .gallery-section {
    padding: 5rem 1rem;
  }

  .gallery-section__header {
    margin-bottom: 2.5rem;
  }

  .gallery-section__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(6, 190px);
    gap: 0.5rem;
  }

  .gallery-section__item {
    border-radius: 0.55rem;
  }

  /*
   * En móvil hacemos la composición mucho más sencilla.
   */
  .gallery-section__item--1 {
    grid-column: span 2;
    grid-row: span 2;
  }

  .gallery-section__item--2,
  .gallery-section__item--3,
  .gallery-section__item--4,
  .gallery-section__item--5,
  .gallery-section__item--7,
  .gallery-section__item--8,
  .gallery-section__item--10,
  .gallery-section__item--11 {
    grid-column: span 1;
    grid-row: span 1;
  }

  .gallery-section__item--6,
  .gallery-section__item--9,
  .gallery-section__item--12 {
    grid-column: span 2;
    grid-row: span 1;
  }

  /*
   * En móvil no necesitamos overlay de hover.
   */
  .gallery-section__item-overlay {
    display: none;
  }

  .gallery-lightbox {
    padding: 3.5rem 1rem;
  }

  .gallery-lightbox__content {
    width: 100%;
    height: 80vh;
  }

  .gallery-lightbox__navigation {
    width: 2.5rem;
    height: 2.5rem;
  }

  .gallery-lightbox__navigation--previous {
    left: 0.75rem;
  }

  .gallery-lightbox__navigation--next {
    right: 0.75rem;
  }

  .gallery-lightbox__close {
    top: 1rem;
    right: 1rem;
  }
}

/* =====================================================
   Menos movimiento
   ===================================================== */

@media (prefers-reduced-motion: reduce) {
  .gallery-section__item img,
  .gallery-section__item-overlay,
  .gallery-section__item-overlay svg,
  .gallery-lightbox {
    transition: none;
  }
}
</style>