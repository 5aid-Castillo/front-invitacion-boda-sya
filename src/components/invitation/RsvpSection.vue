<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseModal from '@/components/common/BaseModal.vue'

interface Props {
  sectionId?: string
  eyebrow?: string
  title?: string
  description?: string
  maxGuests?: number
}

const props = withDefaults(defineProps<Props>(), {
  sectionId: 'rsvp',
  eyebrow: 'Tu presencia es importante',
  title: '¿Nos acompañas?',
  description:
    'Hemos reservado un lugar especial para ti. Nos haría muy felices compartir este día tan importante contigo. ¿Podremos contar con tu presencia?',
  maxGuests: 4,
})

const emit = defineEmits<{
  confirmed: [payload: { attending: true; guestCount: number }]
  declined: []
}>()

type ModalType = 'accept' | 'decline' | null
type DecisionType = 'accepted' | 'declined' | null

const activeModal = ref<ModalType>(null)
const decision = ref<DecisionType>(null)
const isSubmitting = ref(false)

const guestCount = ref(props.maxGuests)

const isModalOpen = computed({
  get: () => activeModal.value !== null,
  set: (value: boolean) => {
    if (!value) activeModal.value = null
  },
})

const safeMaxGuests = computed(() =>
  Math.max(1, Math.floor(props.maxGuests)),
)

const hasMultipleGuests = computed(
  () => safeMaxGuests.value > 1,
)

watch(safeMaxGuests, (newMax) => {
  guestCount.value = Math.min(guestCount.value, newMax)
})

const modalTitle = computed(() => {
  return activeModal.value === 'accept'
    ? '¡Qué alegría!'
    : 'Antes de continuar...'
})

const modalDescription = computed(() => {
  return activeModal.value === 'accept'
    ? 'Nos encantará contar contigo en este día tan especial.'
    : 'Queremos asegurarnos de que esta sea tu decisión.'
})

const openAcceptModal = () => {
  guestCount.value = safeMaxGuests.value
  activeModal.value = 'accept'
}

const openDeclineModal = () => {
  activeModal.value = 'decline'
}

const closeModal = () => {
  activeModal.value = null
}

const decreaseGuests = () => {
  if (guestCount.value > 1) {
    guestCount.value--
  }
}

const increaseGuests = () => {
  if (guestCount.value < safeMaxGuests.value) {
    guestCount.value++
  }
}

const confirmAttendance = async () => {
  if (isSubmitting.value) return

  isSubmitting.value = true

  try {
    // Aquí conectarás posteriormente tu API.
    // Se envía la cantidad de lugares que el invitado utilizará.
    const payload = {
      attending: true as const,
      guestCount: guestCount.value,
    }

    emit('confirmed', payload)

    decision.value = 'accepted'
    activeModal.value = null
  } finally {
    isSubmitting.value = false
  }
}

const confirmDecline = () => {
  emit('declined')

  decision.value = 'declined'
  activeModal.value = null
}
</script>

<template>
  <section :id="props.sectionId" class="rsvp-section">
    <div class="rsvp-section__container">
      <template v-if="!decision">
        <header class="rsvp-section__header">
          <span class="rsvp-section__eyebrow" v-reveal="{ direction: 'up', delay: 900 }">
            {{ props.eyebrow }}
          </span>

          <h2 class="rsvp-section__title" v-reveal="{ direction: 'up', delay: 900 }">
            {{ props.title }}
          </h2>

          <p class="rsvp-section__description" v-reveal="{ direction: 'up', delay: 900 }">
            {{ props.description }}
          </p>
        </header>

        <div class="rsvp-section__invitation" v-reveal="{ direction: 'up', delay: 900 }">
          <div class="rsvp-section__heart" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>

          <p class="rsvp-section__invitation-text">
            Será un placer compartir este momento contigo.
          </p>

          <div class="rsvp-section__actions">
            <button
              type="button"
              class="rsvp-section__button rsvp-section__button--primary"
              @click="openAcceptModal"
            >
              Sí, con gusto asistiré
            </button>

            <button
              type="button"
              class="rsvp-section__button rsvp-section__button--secondary"
              @click="openDeclineModal"
            >
              En esta ocasión no podré acompañarlos
            </button>
          </div>
        </div>
      </template>

      <!-- Confirmación final de asistencia -->
      <div
        v-else-if="decision === 'accepted'"
        class="rsvp-section__success"
      >
        <div class="rsvp-section__success-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5L9.5 17L19 7.5"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <span class="rsvp-section__eyebrow">
          Confirmación recibida
        </span>

        <h3>¡Qué alegría!</h3>

        <p>
          Gracias por confirmar tu asistencia. Estamos muy felices
          de saber que compartirás este día con nosotros.
        </p>

        <span class="rsvp-section__success-detail">
          {{ guestCount }}
          {{ guestCount === 1 ? 'lugar confirmado' : 'lugares confirmados' }}
        </span>
      </div>

      <!-- Confirmación final de rechazo -->
      <div
        v-else-if="decision === 'declined'"
        class="rsvp-section__success"
      >
        <div class="rsvp-section__success-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M7 7L17 17M17 7L7 17"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <span class="rsvp-section__eyebrow">
          Respuesta recibida
        </span>

        <h3>Gracias por avisarnos</h3>

        <p>
          Lamentamos que no puedas acompañarnos, pero agradecemos
          mucho que nos hayas hecho saber tu decisión.
          Te enviamos un abrazo con mucho cariño.
        </p>
      </div>
    </div>

    <!-- Modal reutilizable -->
    <BaseModal
      v-model="isModalOpen"
      :title="modalTitle"
      :description="modalDescription"
      max-width="34rem"
    >
      <!-- Modal de aceptación -->
      <div
        v-if="activeModal === 'accept'"
        class="rsvp-modal"
      >
        <div class="rsvp-modal__reserved">
          <span class="rsvp-modal__reserved-label">
            Lugares reservados para ti
          </span>

          <strong class="rsvp-modal__reserved-number">
            {{ safeMaxGuests }}
          </strong>

          <span class="rsvp-modal__reserved-description">
            {{ safeMaxGuests === 1 ? 'lugar disponible' : 'lugares disponibles' }}
          </span>
        </div>

        <p class="rsvp-modal__message">
          Hemos reservado estos lugares especialmente para ti.
          Puedes indicarnos cuántas personas nos acompañarán.
        </p>

        <div class="rsvp-modal__counter">
          <span class="rsvp-modal__counter-label">
            Número de asistentes
          </span>

          <div class="rsvp-modal__counter-control">
            <button
              type="button"
              class="rsvp-modal__counter-button"
              :disabled="guestCount <= 1"
              aria-label="Disminuir número de asistentes"
              @click="decreaseGuests"
            >
              −
            </button>

            <span
              class="rsvp-modal__counter-value"
              aria-live="polite"
            >
              {{ guestCount }}
            </span>

            <button
              type="button"
              class="rsvp-modal__counter-button"
              :disabled="guestCount >= safeMaxGuests"
              aria-label="Aumentar número de asistentes"
              @click="increaseGuests"
            >
              +
            </button>
          </div>
        </div>

        <p class="rsvp-modal__hint">
          <template v-if="hasMultipleGuests">
            Puedes confirmar desde 1 hasta {{ safeMaxGuests }}
            lugares. No es posible agregar lugares adicionales.
          </template>
          <template v-else>
            Tienes un lugar reservado para asistir.
          </template>
        </p>

        <div class="rsvp-modal__actions">
          <button
            type="button"
            class="rsvp-section__button rsvp-section__button--secondary"
            @click="closeModal"
          >
            Volver
          </button>

          <button
            type="button"
            class="rsvp-section__button rsvp-section__button--primary"
            :disabled="isSubmitting"
            @click="confirmAttendance"
          >
            {{ isSubmitting ? 'Confirmando...' : 'Confirmar asistencia' }}
          </button>
        </div>
      </div>

      <!-- Modal de rechazo -->
      <div
        v-else-if="activeModal === 'decline'"
        class="rsvp-modal"
      >
        <div class="rsvp-modal__decline-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 8v4m0 4h.01M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
              stroke="currentColor"
              stroke-width="1.3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <p class="rsvp-modal__message">
          ¿Estás seguro de que no podrás acompañarnos?
          Nos gustaría mucho contar contigo, pero entendemos
          si no te es posible asistir.
        </p>

        <div class="rsvp-modal__actions">
          <button
            type="button"
            class="rsvp-section__button rsvp-section__button--secondary"
            @click="closeModal"
          >
            Volver
          </button>

          <button
            type="button"
            class="rsvp-section__button rsvp-section__button--primary"
            @click="confirmDecline"
          >
            Sí, confirmar decisión
          </button>
        </div>
      </div>
    </BaseModal>
  </section>
</template>

<style scoped>
.rsvp-section {
  position: relative;
  padding: 7rem 1.5rem;
  background: var(--color-ivory, #fffff0);
  color: var(--color-text, #4a443d);
}

.rsvp-section__container {
  width: min(100%, 720px);
  margin: 0 auto;
}

.rsvp-section__header {
  max-width: 580px;
  margin: 0 auto 2.5rem;
  text-align: center;
}

.rsvp-section__eyebrow {
  display: inline-block;
  margin-bottom: 1rem;
  color: var(--color-accent, #a99a82);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  line-height: 1.5;
  text-transform: uppercase;
}

.rsvp-section__title {
  margin: 0;
  color: var(--color-text, #4a443d);
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 400;
  line-height: 1;
}

.rsvp-section__description {
  max-width: 500px;
  margin: 1.5rem auto 0;
  color: var(--color-muted, #746d63);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.9;
}

.rsvp-section__invitation {
  padding: clamp(1.75rem, 5vw, 3rem);
  border: 1px solid rgba(169, 154, 130, 0.28);
  border-radius: 1.5rem;
  background: rgba(248, 245, 237, 0.7);
  box-shadow: 0 1.5rem 3rem rgba(74, 68, 61, 0.04);
  text-align: center;
}

.rsvp-section__heart {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  margin: 0 auto 1.25rem;
  color: var(--color-accent, #a99a82);
}

.rsvp-section__heart svg {
  width: 1.7rem;
  height: 1.7rem;
}

.rsvp-section__invitation-text {
  margin: 0;
  color: var(--color-muted, #746d63);
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.55rem;
  line-height: 1.4;
}

.rsvp-section__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  margin-top: 2rem;
}

.rsvp-section__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.1rem;
  padding: 0.9rem 1.5rem;
  border: 1px solid transparent;
  border-radius: 999px;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-align: center;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease,
    opacity 0.25s ease;
}

.rsvp-section__button--primary {
  border-color: var(--color-accent, #a99a82);
  background: var(--color-accent, #a99a82);
  color: #fff;
}

.rsvp-section__button--primary:hover:not(:disabled) {
  border-color: var(--color-text, #4a443d);
  background: var(--color-text, #4a443d);
  transform: translateY(-2px);
}

.rsvp-section__button--secondary {
  border-color: rgba(169, 154, 130, 0.45);
  background: transparent;
  color: var(--color-muted, #746d63);
}

.rsvp-section__button--secondary:hover {
  border-color: var(--color-accent, #a99a82);
  background: rgba(169, 154, 130, 0.08);
  color: var(--color-text, #4a443d);
}

.rsvp-section__button:disabled {
  cursor: wait;
  opacity: 0.6;
}

.rsvp-section__success {
  padding: 3rem 2rem;
  border: 1px solid rgba(169, 154, 130, 0.28);
  border-radius: 1.5rem;
  background: rgba(248, 245, 237, 0.7);
  text-align: center;
}

.rsvp-section__success-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  margin: 0 auto 1.5rem;
  border: 1px solid rgba(169, 154, 130, 0.45);
  border-radius: 50%;
  color: var(--color-accent, #a99a82);
}

.rsvp-section__success-icon svg {
  width: 1.8rem;
  height: 1.8rem;
}

.rsvp-section__success h3 {
  margin: 0;
  color: var(--color-text, #4a443d);
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.5rem;
  font-weight: 400;
}

.rsvp-section__success p {
  max-width: 440px;
  margin: 1rem auto 0;
  color: var(--color-muted, #746d63);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.8;
}

.rsvp-section__success-detail {
  display: inline-block;
  margin-top: 1.5rem;
  color: var(--color-accent, #a99a82);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Contenido de los modales */
.rsvp-modal {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.rsvp-modal__reserved {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 1.5rem;
  border: 1px solid rgba(169, 154, 130, 0.25);
  border-radius: 1rem;
  background: #f8f5ed;
}

.rsvp-modal__reserved-label,
.rsvp-modal__reserved-description {
  color: var(--color-muted, #746d63);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 400;
}

.rsvp-modal__reserved-number {
  margin: 0.25rem 0;
  color: var(--color-text, #4a443d);
  font-family: 'Cormorant Garamond', serif;
  font-size: 4rem;
  font-weight: 400;
  line-height: 1;
}

.rsvp-modal__message {
  max-width: 26rem;
  margin: 1.25rem auto;
  color: var(--color-muted, #746d63);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.78rem;
  font-weight: 300;
  line-height: 1.8;
}

.rsvp-modal__counter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 1rem 0;
  border-top: 1px solid rgba(169, 154, 130, 0.2);
  border-bottom: 1px solid rgba(169, 154, 130, 0.2);
}

.rsvp-modal__counter-label {
  color: var(--color-text, #4a443d);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  text-align: left;
}

.rsvp-modal__counter-control {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.rsvp-modal__counter-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid rgba(169, 154, 130, 0.45);
  border-radius: 50%;
  background: #fff;
  color: var(--color-text, #4a443d);
  cursor: pointer;
  font-size: 1.2rem;
  transition: background 0.2s ease;
}

.rsvp-modal__counter-button:hover:not(:disabled) {
  background: #f8f5ed;
}

.rsvp-modal__counter-button:disabled {
  cursor: not-allowed;
  opacity: 0.35;
}

.rsvp-modal__counter-value {
  min-width: 1.25rem;
  color: var(--color-text, #4a443d);
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 500;
}

.rsvp-modal__hint {
  align-self: flex-start;
  margin: 0.8rem 0 0;
  color: var(--color-muted, #746d63);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
  font-weight: 300;
  line-height: 1.6;
  text-align: left;
}

.rsvp-modal__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.65rem;
  width: 100%;
  margin-top: 1.75rem;
}

.rsvp-modal__actions .rsvp-section__button {
  flex: 1;
}

.rsvp-modal__decline-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border: 1px solid rgba(169, 154, 130, 0.35);
  border-radius: 50%;
  color: var(--color-accent, #a99a82);
}

.rsvp-modal__decline-icon svg {
  width: 1.6rem;
  height: 1.6rem;
}

@media (max-width: 640px) {
  .rsvp-section {
    padding: 5rem 1rem;
  }

  .rsvp-section__header {
    margin-bottom: 2rem;
  }

  .rsvp-section__invitation {
    padding: 2rem 1.25rem;
    border-radius: 1.1rem;
  }

  .rsvp-section__actions {
    width: 100%;
  }

  .rsvp-section__actions .rsvp-section__button {
    width: 100%;
  }

  .rsvp-section__success {
    padding: 2.5rem 1.25rem;
  }

  .rsvp-modal__counter {
    align-items: flex-start;
    flex-direction: column;
  }

  .rsvp-modal__counter-control {
    align-self: center;
  }

  .rsvp-modal__actions {
    flex-direction: column-reverse;
  }

  .rsvp-modal__actions .rsvp-section__button {
    width: 100%;
  }
}
</style>