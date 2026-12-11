<script setup lang="ts">
interface GiftRegistry {
  name: string
  description?: string
  url: string
}

interface Props {
  sectionId?: string
  eyebrow?: string
  title?: string
  message?: string
  registries?: GiftRegistry[]
}

withDefaults(defineProps<Props>(), {
  sectionId: 'gift-registry',
  eyebrow: 'Un detalle para nosotros',
  title: 'Mesa de regalos',
  message:
    'Lo más importante para nosotros es compartir este día contigo. Si deseas hacernos un regalo, aquí encontrarás nuestra mesa de regalos.',
  registries: () => [
    {
      name: 'Liverpool',
      description: 'Nuestra mesa de regalos',
      url: '',
    },
  ],
})
</script>

<template>
  <section
    :id="sectionId"
    class="gift-registry"
    aria-labelledby="gift-registry-title"
  >
    <div class="gift-registry__inner">
      <header class="gift-registry__header">
        <p class="gift-registry__eyebrow" v-reveal="{ direction: 'up', delay: 900 }">
          {{ eyebrow }}
        </p>

        <h2
          id="gift-registry-title"
          class="gift-registry__title" v-reveal="{ direction: 'up', delay: 1100 }"
        >
          {{ title }}
        </h2>

        <div class="gift-registry__divider" aria-hidden="true" v-reveal="{ direction: 'up', delay: 1300 }">
          <span></span>
          <span class="gift-registry__divider-icon">♡</span>
          <span></span>
        </div>

        <p class="gift-registry__message" v-reveal="{ direction: 'up', delay: 900 }">
          {{ message }}
        </p>
      </header>

      <div
        v-if="registries.length"
        class="gift-registry__grid" v-reveal="{ direction: 'up', delay: 900 }"
      >
        <article
          v-for="(registry, index) in registries"
          :key="`${registry.name}-${index}`"
          class="gift-card" v-reveal="{ direction: 'up', delay: 900 }"
        >
          <div
            class="gift-card__icon"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M20 12v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8"
              />
              <path d="M2 7h20v5H2z" />
              <path d="M12 21V7" />
              <path
                d="M12 7H7.5A2.5 2.5 0 1 1 10 4.5C10 7 12 7 12 7Z"
              />
              <path
                d="M12 7h4.5A2.5 2.5 0 1 0 14 4.5C14 7 12 7 12 7Z"
              />
            </svg>
          </div>

          <h3 class="gift-card__name">
            {{ registry.name }}
          </h3>

          <p
            v-if="registry.description"
            class="gift-card__description"
          >
            {{ registry.description }}
          </p>

        <a
  v-if="registry.url"
  class="gift-card__button"
  :href="registry.url"
  target="_blank"
  rel="noopener noreferrer"
>
  Ver mesa de regalos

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

      <p class="gift-registry__footer" v-reveal="{ direction: 'up', delay: 900 }">
        Gracias por ser parte de nuestra historia y acompañarnos en
        este momento tan especial.
      </p>
    </div>
  </section>
</template>

<style scoped>
.gift-registry {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: rgba(169, 154, 130, 0.35);
  --color-card: rgba(255, 255, 255, 0.55);

  padding: clamp(4.5rem, 10vw, 8rem) 1.25rem;
  background:
    radial-gradient(
      circle at 50% 50%,
      rgba(255, 255, 255, 0.8),
      transparent 50%
    ),
    var(--color-ivory);
  color: var(--color-text);
}

.gift-registry__inner {
  width: min(100%, 900px);
  margin: 0 auto;
}

.gift-registry__header {
  max-width: 650px;
  margin: 0 auto clamp(2.75rem, 6vw, 4rem);
  text-align: center;
}

.gift-registry__eyebrow {
  margin: 0 0 0.9rem;
  color: var(--color-accent);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.gift-registry__title {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.6rem, 6vw, 4.6rem);
  font-weight: 400;
  line-height: 0.95;
}

.gift-registry__divider {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 180px;
  margin: 1.75rem auto;
}

.gift-registry__divider span:not(.gift-registry__divider-icon) {
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.gift-registry__divider-icon {
  color: var(--color-accent);
  font-family: Georgia, serif;
  font-size: 1rem;
}

.gift-registry__message {
  max-width: 560px;
  margin: 0 auto;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.82rem;
  font-weight: 300;
  line-height: 1.95;
}

.gift-registry__grid {
    display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
  width: 100%;
  max-width: 850px;
  margin: 0 auto;
}

.gift-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 300px;
  padding: 2.75rem 2rem;
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background: var(--color-card);
  box-shadow:
    0 1.5rem 3rem rgba(74, 68, 61, 0.04),
    0 0.25rem 0.75rem rgba(74, 68, 61, 0.025);
  text-align: center;
}

.gift-card__icon {
  display: grid;
  width: 4rem;
  height: 4rem;
  margin-bottom: 1.5rem;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-accent);
}

.gift-card__icon svg {
  width: 1.75rem;
  height: 1.75rem;
}

.gift-card__name {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 2.2rem;
  font-weight: 400;
  line-height: 1;
}

.gift-card__description {
  margin: 0.9rem 0 0;
  color: var(--color-text-soft);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.74rem;
  font-weight: 300;
  line-height: 1.7;
}

.gift-card__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 42px;
  margin-top: auto;
  padding: 0.7rem 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  color: var(--color-text);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    background 180ms ease,
    color 180ms ease,
    border-color 180ms ease;
}

.gift-card__button svg {
  width: 0.85rem;
  height: 0.85rem;
}

.gift-card__button:hover {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-ivory);
}

.gift-card__button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
}

.gift-registry__footer {
  max-width: 500px;
  margin: 3rem auto 0;
  color: var(--color-text-soft);
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.25rem;
  font-style: italic;
  font-weight: 400;
  line-height: 1.6;
  text-align: center;
}

@media (max-width: 650px) {
  .gift-registry {
    padding: 4rem 1rem;
  }

  .gift-registry__grid {
    grid-template-columns: 1fr;
    max-width: 430px;
  }

  .gift-card {
    min-height: 270px;
    padding: 2.5rem 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gift-card__button {
    transition: none;
  }
}
</style>