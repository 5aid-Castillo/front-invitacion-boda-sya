<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

interface Props {
  modelValue: boolean
  title?: string
  description?: string
  maxWidth?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  description: '',
  maxWidth: '32rem',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const close = () => {
  emit('update:modelValue', false)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.modelValue) {
    close()
  }
}

watch(
  () => props.modelValue,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="modal"
        @click.self="close"
        @keydown="handleKeydown"
      >
        <div
          class="modal__content"
          :style="{ maxWidth }"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
        >
          <button
            type="button"
            class="modal__close"
            aria-label="Cerrar modal"
            @click="close"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>

          <header
            v-if="title || description"
            class="modal__header"
          >
            <h2 v-if="title" class="modal__title">
              {{ title }}
            </h2>

            <p v-if="description" class="modal__description">
              {{ description }}
            </p>
          </header>

          <div class="modal__body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 100dvh;
  padding: 1.25rem;

  background: rgba(45, 40, 34, 0.48);
  backdrop-filter: blur(5px);
}

.modal__content {
  position: relative;

  width: 100%;
  min-width: 0;
  max-height: calc(100dvh - 2.5rem);

  overflow-y: auto;

  background: #fffff0;
  border: 1px solid #ded8cc;
  border-radius: 1.25rem;

  box-shadow:
    0 1.5rem 4rem rgba(45, 40, 34, 0.18),
    0 0.25rem 1rem rgba(45, 40, 34, 0.08);
}

.modal__close {
  position: absolute;
  top: 1rem;
  right: 1rem;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.25rem;
  height: 2.25rem;

  border: 1px solid #ded8cc;
  border-radius: 50%;

  background: #fff;
  color: #746d63;

  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.modal__close:hover {
  background: #f8f5ed;
  color: #4a443d;
}

.modal__close svg {
  width: 1.1rem;
  height: 1.1rem;
}

.modal__header {
  padding: 2rem 2rem 0;
  padding-right: 4rem;
}

.modal__title {
  margin: 0;

  color: #4a443d;

  font-family: 'Cormorant Garamond', serif;
  font-size: 2.1rem;
  font-weight: 500;
  line-height: 1;
}

.modal__description {
  margin: 0.65rem 0 0;

  color: #746d63;

  font-family: 'Montserrat', sans-serif;
  font-size: 0.78rem;
  line-height: 1.6;
}

.modal__body {
  padding: 1.75rem 2rem 2rem;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-active .modal__content,
.modal-leave-active .modal__content {
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal__content,
.modal-leave-to .modal__content {
  opacity: 0;
  transform: translateY(0.75rem) scale(0.98);
}

@media (max-width: 480px) {
  .modal {
    align-items: flex-end;
    padding: 0.75rem;
  }

  .modal__content {
    max-height: calc(100dvh - 1.5rem);
    border-radius: 1.25rem;
  }

  .modal__header {
    padding: 1.75rem 1.25rem 0;
    padding-right: 3.5rem;
  }

  .modal__body {
    padding: 1.5rem 1.25rem;
  }
}
</style>