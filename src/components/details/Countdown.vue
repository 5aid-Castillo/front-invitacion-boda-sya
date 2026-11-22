<script setup lang="ts">

import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import leavesIcon from '../../assets/nature_leaves_14.svg'
    interface Props {
        targetDate: string
        eyebrow?: string
        title?: string
        completedMessage?: string
        sectionId?: string
    }

    const props = withDefaults(defineProps<Props>(), {
        eyebrow: 'El gran día se acerca',
        title: 'Cuenta regresiva',
        completedMessage: '¡Hoy es el gran día!',
        sectionId: 'countdown',
    })

    interface CountdownValues {
        days: number
        hours: number
        minutes: number
        seconds: number
    }

    const countdown = ref<CountdownValues>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    })

    const isCompleted = ref(false)

    let countdownInterval: ReturnType<typeof setInterval> | undefined
    
    const targetTimestamp = computed (() => {
        return new Date(props.targetDate).getTime()
    })

    const updateCountdown = () => {
        const now = Date.now()
        const difference = targetTimestamp.value - now
        if(difference <= 0){
            countdown.value = {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
            }

            isCompleted.value = true

            if(countdownInterval){
                clearInterval(countdownInterval)
                countdownInterval = undefined
            }

            return 
            }

            const totalSeconds = Math.floor(difference / 1000)
        
            const days = Math.floor(totalSeconds / 86400)
            const hours = Math.floor((totalSeconds % 86400) / 3600)
            const minutes = Math.floor((totalSeconds % 3600) / 60)
            const seconds = totalSeconds % 60

            countdown.value = {
                days,
                hours,
                minutes,
                seconds,
            }
        }

        const formatNumber = (value: number) => {
            return String(value).padStart(2, '0')

        }
        
        onMounted(() => {
            updateCountdown()
            countdownInterval = setInterval(updateCountdown, 1000)
        })
        
        onBeforeUnmount(() => {
            if (countdownInterval) {
                clearInterval(countdownInterval)
            }
})
    
    



</script>

<template>
  <section
    :id="sectionId"
    class="countdown-section"
    aria-labelledby="countdown-title"
  >
    <div class="countdown-container">
      <!-- Encabezado -->
      <div class="countdown-header">
        <p class="countdown-eyebrow" v-reveal="{ direction: 'up', delay: 700 }">
          {{ eyebrow }}
        </p>

        <h2
          id="countdown-title"
          class="countdown-title" v-reveal="{ direction: 'up', delay: 700 }"
        >
          {{ title }}
        </h2>

        <div
          class="countdown-divider"
          aria-hidden="true"
        v-reveal="{ direction: 'up', delay: 700 }"
        >
          <span class="countdown-divider__line" />
          <span class="hero-divider__leaves">
          <img
            :src="leavesIcon"
            alt=""
          />
        </span>
          <span class="countdown-divider__line" />
        </div>
      </div>

      <!-- Estado completado -->
      <div
        v-if="isCompleted"
        class="countdown-completed"
        role="status"
      >
        <span class="hero-divider__leaves">
          <img
            :src="leavesIcon"
            alt=""
          />
        </span>

        <p class="countdown-completed__message">
          {{ completedMessage }}
        </p>
      </div>

      <!-- Contador -->
      <div
        v-else
        class="countdown-timer"
        role="timer"
        aria-live="polite"
        :aria-label="`Faltan ${countdown.days} días, ${countdown.hours} horas, ${countdown.minutes} minutos y ${countdown.seconds} segundos`"
        v-reveal="{ direction: 'up', delay: 900 }"
      >
        <div class="countdown-unit">
          <span class="countdown-unit__value">
            {{ formatNumber(countdown.days) }}
          </span>

          <span class="countdown-unit__label">
            Días
          </span>
        </div>

        <span
          class="countdown-separator"
          aria-hidden="true"
        >
          :
        </span>

        <div class="countdown-unit">
          <span class="countdown-unit__value">
            {{ formatNumber(countdown.hours) }}
          </span>

          <span class="countdown-unit__label">
            Horas
          </span>
        </div>

        <span
          class="countdown-separator"
          aria-hidden="true"
        >
          :
        </span>

        <div class="countdown-unit">
          <span class="countdown-unit__value">
            {{ formatNumber(countdown.minutes) }}
          </span>

          <span class="countdown-unit__label">
            Minutos
          </span>
        </div>

        <span
          class="countdown-separator"
          aria-hidden="true"
        >
          :
        </span>

        <div class="countdown-unit">
          <span class="countdown-unit__value">
            {{ formatNumber(countdown.seconds) }}
          </span>

          <span class="countdown-unit__label">
            Segundos
          </span>
        </div>
      </div>

      <!-- Decoración inferior -->
      <div
        class="countdown-bottom-ornament"
        aria-hidden="true"
      >
    
      </div>
    </div>
  </section>
</template>

<style scoped>
/* =====================================================
   Variables
   ===================================================== */

.countdown-section {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: rgba(169, 154, 130, 0.35);

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;

  padding: clamp(4.5rem, 9vw, 7rem) 1.5rem;

  background:
    linear-gradient(
      180deg,
      var(--color-ivory-soft) 0%,
      var(--color-ivory) 100%
    );

  color: var(--color-text);

  text-align: center;
  scroll-margin-top: 1rem;
}

/* =====================================================
   Contenedor
   ===================================================== */

.countdown-container {
  display: flex;
  flex-direction: column;
  align-items: center;

  width: min(100%, 56rem);
}

/* =====================================================
   Encabezado
   ===================================================== */

.countdown-header {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.countdown-eyebrow {
  margin: 0 0 0.85rem;

  color: var(--color-accent);

  font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(0.62rem, 1.2vw, 0.75rem);
  font-weight: 500;
  letter-spacing: 0.3em;
  line-height: 1.6;
  text-transform: uppercase;
}

.countdown-title {
  margin: 0;

  color: var(--color-text);

  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 400;
  letter-spacing: 0.015em;
  line-height: 1;
}

/* =====================================================
   Separador
   ===================================================== */

.countdown-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;

  margin: 1.5rem 0 2.75rem;
}

.countdown-divider__line {
  display: block;

  width: clamp(2.5rem, 8vw, 5rem);
  height: 1px;

  background: var(--color-border);
}

.countdown-divider__diamond {
  color: var(--color-accent);

  font-size: 0.45rem;
  line-height: 1;
}

/* =====================================================
   Contador
   ===================================================== */

.countdown-timer {
  display: flex;
  align-items: flex-start;
  justify-content: center;

  width: 100%;
  max-width: 48rem;
}

.countdown-unit {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.countdown-unit__value {
  color: var(--color-text);

  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 0.9;
  font-variant-numeric: tabular-nums;
}

.countdown-unit__label {
  color: var(--color-text-soft);

  font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(0.55rem, 1.2vw, 0.7rem);
  font-weight: 500;
  letter-spacing: 0.18em;
  line-height: 1.5;
  text-transform: uppercase;
}

.countdown-separator {
  margin-top: clamp(0.3rem, 1vw, 0.8rem);

  color: var(--color-accent);

  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 300;
  line-height: 0.9;
}

/* =====================================================
   Estado completado
   ===================================================== */

.countdown-completed {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  min-height: 8rem;
  justify-content: center;
}

.countdown-completed__symbol {
  color: var(--color-accent);

  font-size: 1.5rem;
}

.countdown-completed__message {
  margin: 0;

  color: var(--color-text);

  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  font-style: italic;
  font-weight: 400;
}

/* =====================================================
   Ornamento inferior
   ===================================================== */

.countdown-bottom-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  width: 100%;
  margin-top: 3rem;
}

.countdown-bottom-ornament__line {
  display: block;

  width: clamp(3rem, 12vw, 7rem);
  height: 1px;

  background: var(--color-border);
}

.countdown-bottom-ornament__symbol {
  color: var(--color-accent);

  font-size: 0.65rem;
  line-height: 1;
}

/* =====================================================
   Tablet
   ===================================================== */

@media (max-width: 768px) {
  .countdown-section {
    padding: 5rem 1.25rem;
  }

  .countdown-divider {
    margin-bottom: 2.25rem;
  }

  .countdown-timer {
    max-width: 38rem;
  }
}

/* =====================================================
   Móvil
   ===================================================== */

@media (max-width: 480px) {
  .countdown-section {
    padding: 4.5rem 1rem;
  }

  .countdown-eyebrow {
    font-size: 0.58rem;
    letter-spacing: 0.22em;
  }

  .countdown-title {
    font-size: clamp(2.5rem, 13vw, 3.75rem);
  }

  .countdown-divider {
    gap: 0.6rem;
    margin: 1.5rem 0 2rem;
  }

  .countdown-divider__line {
    width: 2.5rem;
  }

  .countdown-timer {
    width: 100%;
  }

  .countdown-unit {
    gap: 0.6rem;
  }

  .countdown-unit__value {
    font-size: clamp(2.3rem, 11vw, 3.5rem);
  }

  .countdown-unit__label {
    font-size: 0.48rem;
    letter-spacing: 0.1em;
  }

  .countdown-separator {
    font-size: 1.8rem;
  }

  .countdown-bottom-ornament {
    margin-top: 2.5rem;
  }
}

/* =====================================================
   Menos movimiento
   ===================================================== */

@media (prefers-reduced-motion: reduce) {
  .countdown-section {
    scroll-behavior: auto;
  }
}
</style>