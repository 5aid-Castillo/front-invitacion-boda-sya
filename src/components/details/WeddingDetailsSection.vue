<script setup lang="ts">
interface EventDetails {
  time?: string
  title: string
  venue: string
  address?: string
  description?: string
  mapUrl?: string
}

interface Props {
  sectionId?: string
  eyebrow?: string
  title?: string
  date?: string
  ceremony?: EventDetails
  reception?: EventDetails
}

withDefaults(defineProps<Props>(), {
  sectionId: 'wedding-details',
  eyebrow: 'El día de nuestra boda',
  title: 'Detalles del evento',
  date: 'Sábado, 10 de abril de 2027',
  ceremony: () => ({
    time: '17:00 h',
    title: 'Ceremonia',
    venue: 'Iglesia o lugar de la ceremonia',
    address: 'Dirección de la ceremonia',
    description: 'Acompáñanos a celebrar el comienzo de nuestra nueva historia.',
    mapUrl: '',
  }),
  reception: () => ({
    time: '19:00 h',
    title: 'Recepción',
    venue: 'Salón de recepción',
    address: 'Dirección de la recepción',
    description: 'Después de la ceremonia, celebraremos juntos con cena, música y alegría.',
    mapUrl: '',
  }),
})
</script>

<template>
  <section
    :id="sectionId"
    class="wedding-details"
    aria-labelledby="wedding-details-title"
  >
    <div class="wedding-details__inner">
      <header class="wedding-details__header">
        <p class="wedding-details__eyebrow" v-reveal="{ direction: 'up', delay: 900 }">
          {{ eyebrow }}
        </p>

        <h2
          id="wedding-details-title"
          class="wedding-details__title" v-reveal="{ direction: 'up', delay: 900 }"
        >
          {{ title }}
        </h2>

        <div class="wedding-details__divider" aria-hidden="true" v-reveal="{ direction: 'up', delay: 900 }">
          <span></span>
          <span class="wedding-details__divider-icon">✦</span>
          <span></span>
        </div>

        <p class="wedding-details__date" v-reveal="{ direction: 'up', delay: 900 }">
          {{ date }}
        </p>
      </header>

      <div class="wedding-details__events">
        <article class="event-card" v-reveal="{ direction: 'up', delay: 900 }">
          <div class="event-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 21h18" />
              <path d="M5 21V10l7-5 7 5v11" />
              <path d="M8 21v-7h8v7" />
              <path d="M9 10h.01" />
              <path d="M12 10h.01" />
              <path d="M15 10h.01" />
            </svg>
          </div>

          <p class="event-card__time">
            {{ ceremony.time }}
          </p>

          <h3 class="event-card__title">
            {{ ceremony.title }}
          </h3>

          <div class="event-card__separator" aria-hidden="true"></div>

          <p class="event-card__venue">
            {{ ceremony.venue }}
          </p>

          <p
            v-if="ceremony.address"
            class="event-card__address"
          >
            {{ ceremony.address }}
          </p>

          <p
            v-if="ceremony.description"
            class="event-card__description"
          >
            {{ ceremony.description }}
          </p>

          <a
            v-if="ceremony.mapUrl"
            class="event-card__map-link"
            :href="ceremony.mapUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver ubicación
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </article>

        <article class="event-card" v-reveal="{ direction: 'up', delay: 900 }">
          <div class="event-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 10h16" />
              <path d="M5 10v9h14v-9" />
              <path d="M3 19h18" />
              <path d="M6 7h12" />
              <path d="M8 4v3" />
              <path d="M16 4v3" />
              <path d="M7 13h.01" />
              <path d="M12 13h.01" />
              <path d="M17 13h.01" />
              <path d="M7 16h.01" />
              <path d="M12 16h.01" />
              <path d="M17 16h.01" />
            </svg>
          </div>

          <p class="event-card__time">
            {{ reception.time }}
          </p>

          <h3 class="event-card__title">
            {{ reception.title }}
          </h3>

          <div class="event-card__separator" aria-hidden="true"></div>

          <p class="event-card__venue">
            {{ reception.venue }}
          </p>

          <p
            v-if="reception.address"
            class="event-card__address"
          >
            {{ reception.address }}
          </p>

          <p
            v-if="reception.description"
            class="event-card__description"
          >
            {{ reception.description }}
          </p>

          <a
            v-if="reception.mapUrl"
            class="event-card__map-link"
            :href="reception.mapUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver ubicación
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wedding-details {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: rgba(169, 154, 130, 0.35);
  --color-card: rgba(255, 255, 255, 0.5);

  position: relative;
  padding: clamp(4.5rem, 10vw, 8rem) 1.25rem;
  background:
    radial-gradient(
      circle at 50% 0%,
      rgba(255, 255, 255, 0.85),
      transparent 45%
    ),
    var(--color-ivory);
  color: var(--color-text);
}

.wedding-details__inner {
  width: min(100%, 1080px);
  margin: 0 auto;
}

.wedding-details__header {
  max-width: 650px;
  margin: 0 auto clamp(2.75rem, 6vw, 4.5rem);
  text-align: center;
}

.wedding-details__eyebrow {
  margin: 0 0 0.9rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  line-height: 1.5;
  text-transform: uppercase;
}

.wedding-details__title {
  margin: 0;
  color: var(--color-text);
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.6rem, 6vw, 4.6rem);
  font-weight: 400;
  line-height: 0.95;
}

.wedding-details__divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: min(100%, 180px);
  margin: 1.75rem auto;
}

.wedding-details__divider span:not(.wedding-details__divider-icon) {
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.wedding-details__divider-icon {
  color: var(--color-accent);
  font-size: 0.75rem;
}

.wedding-details__date {
  margin: 0;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(0.8rem, 1.8vw, 0.95rem);
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1.7;
  text-transform: uppercase;
}

.wedding-details__events {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1rem, 3vw, 2rem);
}

.event-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 440px;
  padding: clamp(2rem, 4vw, 3.25rem) clamp(1.25rem, 4vw, 3rem);
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background: var(--color-card);
  box-shadow:
    0 1.5rem 3rem rgba(74, 68, 61, 0.045),
    0 0.25rem 0.75rem rgba(74, 68, 61, 0.025);
  text-align: center;
}

.event-card__icon {
  display: grid;
  width: 3.75rem;
  height: 3.75rem;
  margin-bottom: 1.5rem;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-accent);
}

.event-card__icon svg {
  width: 1.65rem;
  height: 1.65rem;
}

.event-card__time {
  margin: 0 0 0.75rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.event-card__title {
  margin: 0;
  color: var(--color-text);
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 400;
  line-height: 1;
}

.event-card__separator {
  width: 2.5rem;
  height: 1px;
  margin: 1.4rem 0;
  background: var(--color-border);
}

.event-card__venue {
  margin: 0;
  color: var(--color-text);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.6;
}

.event-card__address {
  max-width: 300px;
  margin: 0.45rem 0 0;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  font-weight: 300;
  line-height: 1.7;
}

.event-card__description {
  max-width: 330px;
  margin: 1.5rem 0 0;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.78rem;
  font-weight: 300;
  line-height: 1.8;
}

.event-card__map-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: auto;
  padding-top: 2rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    color 180ms ease,
    gap 180ms ease;
}

.event-card__map-link svg {
  width: 0.9rem;
  height: 0.9rem;
}

.event-card__map-link:hover {
  gap: 0.65rem;
  color: var(--color-text);
}

.event-card__map-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 5px;
  border-radius: 0.25rem;
}

@media (max-width: 700px) {
  .wedding-details {
    padding: 4rem 1rem;
  }

  .wedding-details__events {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .event-card {
    min-height: auto;
    padding: 2.5rem 1.5rem;
  }

  .event-card__map-link {
    margin-top: 1.75rem;
    padding-top: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .event-card__map-link {
    transition: none;
  }
}
</style>