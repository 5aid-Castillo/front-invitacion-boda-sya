
<script setup lang="ts">
import leavesIcon from '../../assets/nature_leaves_14.svg'
interface Props {
    title?:string
    message?:string
    secondaryMessage?:string
    signature?:string
    sectionId?:string
}
withDefaults(defineProps<Props>(), {
  title: 'Un día para recordar',
  message:
    'Hay momentos que se quedan para siempre en el corazón. Después de tantos momentos compartidos, queremos celebrar este nuevo capítulo contigo.',
  secondaryMessage:
    'Nos encantaría contar con tu presencia en este día tan especial.',
  signature: 'Sebastián y América',
  sectionId: 'invitation',
})

</script>


<template>
  <section
    :id="sectionId"
    class="invitation-section"
    aria-labelledby="invitation-title" 
  >
    <div class="invitation-container">
      <!-- Decoración superior -->
      <div
        class="invitation-ornament invitation-ornament--top"
        aria-hidden="true"
      >
       
      </div>

      <!-- Contenido -->
      <div class="invitation-content">
        <p class="invitation-eyebrow" v-reveal="{ direction: 'up', delay: 1000 }">
          Con mucha alegría
        </p>

        <h2
          id="invitation-title"
          class="invitation-title" v-reveal="{ direction: 'up', delay: 1000 }"
        >
          {{ title }}
        </h2>

        <div
          class="invitation-divider"
          aria-hidden="true" v-reveal="{ direction: 'up', delay: 1000 }"
        >
           <span class="invitation-ornament__line" />
         <span class="hero-divider__leaves">
          <img
            :src="leavesIcon"
            alt="Decorative leaves"
          />
        </span>
        <span class="invitation-ornament__line" />
        </div>

        <p class="invitation-message" v-reveal="{ direction: 'up', delay: 1000 }">
          {{ message }}
        </p>

        <p class="invitation-message invitation-message--secondary" v-reveal="{ direction: 'up', delay: 1000 }">
          {{ secondaryMessage }}
        </p>

        <div class="invitation-signature">
          <span class="invitation-signature__line" />

          <p class="invitation-signature__text" v-reveal="{ direction: 'up', delay: 1000 }">
            {{ signature }}
          </p>

          <span class="invitation-signature__line" v-reveal="{ direction: 'up', delay: 1000 }"/>
        </div>
      </div>

    
    </div>
  </section>
</template>

<style scoped>
/* =====================================================
   Variables
   ===================================================== */

.invitation-section {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: #aa9b8259;

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 70vh;

  padding: clamp(5rem, 10vw, 8rem) 1.5rem;

  overflow: hidden;

  background:
    linear-gradient(
      180deg,
      var(--color-ivory) 0%,
      var(--color-ivory-soft) 100%
    );

  color: var(--color-text);

  scroll-margin-top: 1rem;
}

/* =====================================================
   Contenedor
   ===================================================== */

.invitation-container {
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;

  width: min(100%, 48rem);

  text-align: center;
}

/* =====================================================
   Contenido
   ===================================================== */

.invitation-content {
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;

  animation: invitation-reveal 1s ease-out both;
}

.invitation-eyebrow {
  margin: 0 0 1rem;

  color: var(--color-accent);

  font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(0.62rem, 1.2vw, 0.75rem);
  font-weight: 500;
  letter-spacing: 0.3em;
  line-height: 1.6;
  text-transform: uppercase;
}

.invitation-title {
  margin: 0;

  color: var(--color-text);

  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: clamp(2.8rem, 7vw, 5rem);
  font-weight: 400;
  letter-spacing: 0.015em;
  line-height: 1;

  text-wrap: balance;
}

/* =====================================================
   Separador
   ===================================================== */

.invitation-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;

  margin: 1.75rem 0 2rem;
}

.invitation-divider__line {
  display: block;

  width: clamp(2.5rem, 8vw, 5rem);
  height: 1px;

  background: var(--color-border);
}

.invitation-divider__diamond {
  color: var(--color-accent);

  font-size: 0.45rem;
  line-height: 1;
}

/* =====================================================
   Mensajes
   ===================================================== */

.invitation-message {
  max-width: 38rem;
  margin: 0;

  color: var(--color-text);

  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: clamp(1.35rem, 2.8vw, 1.75rem);
  font-weight: 400;
  letter-spacing: 0.01em;
  line-height: 1.65;

  text-wrap: pretty;
}

.invitation-message--secondary {
  margin-top: 1.25rem;

  color: var(--color-text-soft);

  font-size: clamp(1.15rem, 2.4vw, 1.45rem);
}

/* =====================================================
   Firma
   ===================================================== */

.invitation-signature {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  margin-top: 2.5rem;
}

.invitation-signature__line {
  display: block;

  width: clamp(2rem, 7vw, 4rem);
  height: 1px;

  background: var(--color-border);
}

.invitation-signature__text {
  margin: 0;

  color: var(--color-accent);

  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: clamp(1.35rem, 3vw, 1.8rem);
  font-style: italic;
  font-weight: 500;
  letter-spacing: 0.04em;
}

/* =====================================================
   Ornamentos
   ===================================================== */

.invitation-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  width: 100%;

  opacity: 0.8;
}

.invitation-ornament--top {
  margin-bottom: 3rem;
}

.invitation-ornament--bottom {
  margin-top: 3rem;
}

.invitation-ornament__line {
  display: block;

  width: clamp(3rem, 12vw, 7rem);
  height: 1px;

  background: var(--color-border);
}

.invitation-ornament__symbol {
  color: var(--color-accent);

  font-size: 0.65rem;
  line-height: 1;
}

/* =====================================================
   Animación
   ===================================================== */

@keyframes invitation-reveal {
  from {
    opacity: 0;
    transform: translateY(1.25rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* =====================================================
   Tablet
   ===================================================== */

@media (max-width: 768px) {

  .invitation-section {
    min-height: auto;
    padding: 5rem 1.25rem;
  }

  .invitation-message {
    max-width: 34rem;
  }

  .invitation-ornament--top {
    margin-bottom: 2.5rem;
  }

  .invitation-ornament--bottom {
    margin-top: 2.5rem;
  }
}

/* =====================================================
   Móvil
   ===================================================== */

@media (max-width: 480px) {
  
  .invitation-section {
    padding: 4.5rem 1.25rem;
  }

  .invitation-eyebrow {
    font-size: 0.58rem;
    letter-spacing: 0.22em;
  }

  .invitation-title {
    font-size: clamp(2.7rem, 13vw, 4rem);
  }

  .invitation-divider {
    gap: 0.6rem;
    margin: 1.5rem 0 1.75rem;
  }

  .invitation-divider__line {
    width: 2.5rem;
  }

  .invitation-message {
    font-size: 1.35rem;
    line-height: 1.6;
  }

  .invitation-message--secondary {
    font-size: 1.2rem;
  }

  .invitation-signature {
    gap: 0.75rem;
    margin-top: 2rem;
  }

  .invitation-signature__line {
    width: 2rem;
  }

  .invitation-ornament--top {
    margin-bottom: 2rem;
  }

  .invitation-ornament--bottom {
    margin-top: 2rem;
  }

  .invitation-ornament__line {
    width: 3rem;
  }
}

/* =====================================================
   Menos movimiento
   ===================================================== */

@media (prefers-reduced-motion: reduce) {
  .invitation-content {
    animation: none;
  }
}
</style>