<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import leavesIcon from '../../assets/nature_leaves_14.svg'


interface Props {
  videoUrl?: string
  posterUrl?: string
  title?: string
  dateText?: string
  description?: string
  sectionId?: string
  autoplay?: boolean
  pauseWhenOutOfView?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  videoUrl: '',
  posterUrl: '',
  title: 'Save the date',
  dateText: 'April 10',
  description: 'Una fecha para recordar.',
  sectionId: 'save-the-date',
  autoplay: true,
  pauseWhenOutOfView: true,
})

const videoRef = ref<HTMLVideoElement | null>(null)
const sectionRef = ref<HTMLElement | null>(null)
const isVideoVisible = ref(false)

const hasVideo = computed(() => Boolean(props.videoUrl))

let observer: IntersectionObserver | null = null

const playVideo = async () => {
  if (!videoRef.value || !props.autoplay) return

  try {
    await videoRef.value.play()
  } catch {
    // El navegador puede bloquear el autoplay.
    // En ese caso, el usuario podrá reproducirlo manualmente.
  }
}

const pauseVideo = () => {
  if (!videoRef.value || !props.pauseWhenOutOfView) return

  videoRef.value.pause()
}

onMounted(() => {
  if (!sectionRef.value || !hasVideo.value || !props.autoplay) return

  observer = new IntersectionObserver(
    ([entry]) => {
      if(!entry) return
      isVideoVisible.value = entry.isIntersecting

      if (entry.isIntersecting) {
        void playVideo()
      } else {
        pauseVideo()
      }
    },
    {
      threshold: 0.45,
    },
  )

  observer.observe(sectionRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <section
    :id="sectionId"
    ref="sectionRef"
    class="save-the-date"
    aria-labelledby="save-the-date-title"
  >
    <div class="save-the-date__inner">
      <p class="save-the-date__eyebrow" v-reveal="{ direction: 'up', delay: 900 }">Save the date</p>

      <h2 id="save-the-date-title" class="save-the-date__title" v-reveal="{ direction: 'up', delay: 1100 }">
        {{ title }}
      </h2>

      <div class="save-the-date__divider" aria-hidden="true">
        <span class="save-the-date-divider__line" />
         <span class="hero-divider__leaves">
          <img
            :src="leavesIcon"
            alt=""
          />
     
        </span>
        <span class="save-the-date-divider__line" />
      </div>

      <p class="save-the-date__date" v-reveal="{ direction: 'up', delay: 1300 }">
        {{ dateText }}
      </p>

      <p class="save-the-date__description" v-reveal="{ direction: 'up', delay: 1500 }">
        {{ description }}
      </p>

      <div
        v-if="hasVideo"
        class="save-the-date__video-wrapper"
      >
        <video
          ref="videoRef"
          class="save-the-date__video"
          :src="videoUrl"
          :poster="posterUrl || undefined"
          controls
          muted
          playsinline
          preload="metadata"
          :aria-label="`Video de Save the date: ${dateText}`"
        >
          Tu navegador no soporta la reproducción de videos.
        </video>

        <p class="save-the-date__video-note">
         
        </p>
      </div>

      <div
        v-else
        class="save-the-date__placeholder"
        role="img"
        aria-label="Espacio reservado para el video de Save the date"
      >
        <span class="save-the-date__placeholder-icon">▶</span>
        <span>Próximamente nuestro video</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.save-the-date {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: rgba(169, 154, 130, 0.35);

  position: relative;
  padding: clamp(4.5rem, 10vw, 8rem) 1.25rem;
  background:
    radial-gradient(
      circle at 50% 0%,
      rgba(255, 255, 255, 0.8),
      transparent 42%
    ),
    var(--color-ivory-soft);
  color: var(--color-text);
}

.save-the-date__inner {
  width: min(100%, 900px);
  margin: 0 auto;
  text-align: center;
}

.save-the-date__eyebrow {
  margin: 0 0 0.9rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  line-height: 1.5;
  text-transform: uppercase;
}

.save-the-date__title {
  margin: 0;
  color: var(--color-text);
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 400;
  line-height: 0.95;
}

.save-the-date__divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: min(100%, 180px);
  margin: 1.75rem auto;
}

/* .save-the-date__divider span:not(.save-the-date__divider-icon) {
  flex: 1;
  height: 1px;
  background: var(--color-border);
} */
.save-the-date-divider__line{
  display: block;

  width: clamp(2.5rem, 8vw, 5rem);
  height: 1px;

  background: var(--color-border);
}

.save-the-date__divider-icon {
  color: var(--color-accent);
  font-size: 0.75rem;
}

.save-the-date__date {
  margin: 0;
  color: var(--color-text);
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1rem, 2vw, 1.2rem);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.save-the-date__description {
  max-width: 500px;
  margin: 1rem auto 2.5rem;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.9;
}

.save-the-date__video-wrapper {
  width: min(100%, 760px);
  margin: 0 auto;
}

.save-the-date__video {
  display: block;
  width: 100%;
  max-width: 430px;
  height: auto;
  aspect-ratio: 9 / 16;
  margin: 0 auto;
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background: #e9e3d8;
  box-shadow:
    0 1.5rem 3rem rgba(74, 68, 61, 0.08),
    0 0.25rem 0.75rem rgba(74, 68, 61, 0.04);
  object-fit: cover;
}

.save-the-date__video-note {
  margin: 0.9rem 0 0;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 300;
  letter-spacing: 0.03em;
}

.save-the-date__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: min(100%, 760px);
  min-height: 300px;
  margin: 0 auto;
  padding: 2rem;
  border: 1px dashed var(--color-border);
  border-radius: 1.25rem;
  background: rgba(255, 255, 255, 0.35);
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
}

.save-the-date__placeholder-icon {
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-accent);
  font-size: 0.9rem;
}

@media (max-width: 600px) {
  .save-the-date {
    padding: 4rem 1rem;
  }

  .save-the-date__video {
    border-radius: 0.9rem;
  }

  .save-the-date__video-note {
    font-size: 0.62rem;
    line-height: 1.6;
  }
}
@media (max-width: 480px){
   .save-the-date-divider__line {
    width: 2.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .save-the-date__video {
    scroll-behavior: auto;
  }
}
</style>