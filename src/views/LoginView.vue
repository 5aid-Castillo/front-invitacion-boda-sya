<script setup lang="ts">
import { ref } from 'vue'

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const isSubmitting = ref(false)

const handleSubmit = async () => {
  if (!username.value || !password.value) {
    return
  }

  isSubmitting.value = true

  try {
    // Aquí posteriormente puedes conectar tu API
    console.log({
      username: username.value,
      password: password.value,
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="login">
    <!-- Decoraciones -->
    <div
      class="login__decoration login__decoration--top"
      aria-hidden="true"
    />

    <div
      class="login__decoration login__decoration--bottom"
      aria-hidden="true"
    />

    <section class="login-card">
      <!-- Encabezado -->
      <header class="login-header">
        <div class="login-heart" aria-hidden="true">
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
        </div>

        <p class="login-header__eyebrow">
          Nuestra boda
        </p>

        <h1 class="login-header__title">
          Sebastián & América
        </h1>

        <p class="login-header__description">
          Ingresa para continuar
        </p>
      </header>

      <!-- Formulario -->
      <form
        class="login-form"
        @submit.prevent="handleSubmit"
      >
        <!-- Username -->
        <div class="form-field">
          <label for="username">
            Usuario
          </label>

          <div class="input-wrapper">
            <svg
              class="input-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                stroke-width="1.4"
              />

              <path
                d="M5 20c.8-3.3 3.1-5 7-5s6.2 1.7 7 5"
                stroke="currentColor"
                stroke-width="1.4"
                stroke-linecap="round"
              />
            </svg>

            <input
              id="username"
              v-model="username"
              type="text"
              name="username"
              autocomplete="username"
              placeholder="Ingresa tu usuario"
              required
            />
          </div>
        </div>

        <!-- Password -->
        <div class="form-field">
          <label for="password">
            Contraseña
          </label>

          <div class="input-wrapper">
            <svg
              class="input-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="5"
                y="10"
                width="14"
                height="10"
                rx="2"
                stroke="currentColor"
                stroke-width="1.4"
              />

              <path
                d="M8 10V7.5a4 4 0 0 1 8 0V10"
                stroke="currentColor"
                stroke-width="1.4"
                stroke-linecap="round"
              />

              <circle
                cx="12"
                cy="15"
                r="1"
                fill="currentColor"
              />
            </svg>

            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              name="password"
              autocomplete="current-password"
              placeholder="Ingresa tu contraseña"
              required
            />

            <button
              type="button"
              class="password-toggle"
              :aria-label="
                showPassword
                  ? 'Ocultar contraseña'
                  : 'Mostrar contraseña'
              "
              @click="showPassword = !showPassword"
            >
              <svg
                v-if="!showPassword"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z"
                  stroke="currentColor"
                  stroke-width="1.4"
                />

                <circle
                  cx="12"
                  cy="12"
                  r="2.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                />
              </svg>

              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 3l18 18"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />

                <path
                  d="M10.6 6.2A10.5 10.5 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.2 3.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />

                <path
                  d="M6.1 8.2C3.7 9.8 2.5 12 2.5 12s3.5 6 9.5 6c1 0 1.9-.2 2.7-.4"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Botón -->
        <button
          class="login-button"
          type="submit"
          :disabled="isSubmitting"
        >
          <span v-if="!isSubmitting">
            Ingresar
          </span>

          <span v-else>
            Ingresando...
          </span>
        </button>
      </form>

      <footer class="login-footer">
        <span class="login-footer__line" />

        <p>
          10 de abril de 2027
        </p>

        <span class="login-footer__line" />
      </footer>
    </section>
  </main>
</template>

<style scoped>
/* =====================================================
   Login
   ===================================================== */

.login {
  --color-ivory: #fffff0;
  --color-ivory-soft: #f8f5ed;
  --color-text: #4a443d;
  --color-text-soft: #746d63;
  --color-accent: #a99a82;
  --color-border: #ded8cc;
  --color-white: #ffffff;

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-width: 0;
  min-height: 100svh;
  min-height: 100dvh;

  padding: 2rem 1.25rem;

  overflow: hidden;

  background:
    radial-gradient(
      circle at 20% 20%,
      rgba(169, 154, 130, 0.08),
      transparent 32%
    ),
    radial-gradient(
      circle at 80% 80%,
      rgba(169, 154, 130, 0.08),
      transparent 32%
    ),
    var(--color-ivory);

  color: var(--color-text);
}
/* =====================================================
   Decoraciones
   ===================================================== */

.login__decoration {
  position: absolute;

  width: 22rem;
  height: 22rem;

  border: 1px solid rgba(169, 154, 130, 0.18);
  border-radius: 50%;

  pointer-events: none;
}

.login__decoration--top {
  top: -14rem;
  right: -9rem;
}

.login__decoration--bottom {
  bottom: -15rem;
  left: -10rem;
}

/* =====================================================
   Card
   ===================================================== */

.login-card {
  position: relative;
  z-index: 1;

  width: 100%;
  max-width: 27rem;
  min-width: 0;

  margin: 0 auto;

  padding: 3.25rem 3rem 2.5rem;

  background: rgba(255, 255, 255, 0.72);

  border: 1px solid rgba(169, 154, 130, 0.22);
  border-radius: 1.5rem;

  box-shadow:
    0 1.5rem 4rem rgba(74, 68, 61, 0.08),
    0 0.25rem 1rem rgba(74, 68, 61, 0.04);

  backdrop-filter: blur(10px);
}

/* =====================================================
   Header
   ===================================================== */

.login-header {
  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;
}

.login-heart {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.5rem;
  height: 2.5rem;

  margin-bottom: 1.25rem;

  color: var(--color-accent);
}

.login-heart svg {
  width: 1.75rem;
  height: 1.75rem;
}

.login-header__eyebrow {
  margin: 0 0 0.5rem;

  color: var(--color-text-soft);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.62rem;
  font-weight: 500;

  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.login-header__title {
  margin: 0;

  color: var(--color-text);

  font-family:
    'Cormorant Garamond',
    Georgia,
    'Times New Roman',
    serif;

  font-size: clamp(2.8rem, 10vw, 4rem);
  font-weight: 400;

  line-height: 0.95;
}

.login-header__description {
  margin: 1rem 0 0;

  color: var(--color-text-soft);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.72rem;
  font-weight: 400;

  letter-spacing: 0.04em;
}

/* =====================================================
   Formulario
   ===================================================== */

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  margin-top: 2.5rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-field label {
  color: var(--color-text);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.68rem;
  font-weight: 500;

  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.input-wrapper {
  position: relative;

  display: flex;
  align-items: center;

  width: 100%;
  min-width: 0;
}

.input-icon {
  position: absolute;
  left: 1rem;

  width: 1.1rem;
  height: 1.1rem;

  color: var(--color-accent);

  pointer-events: none;
}

.input-wrapper input {
  display: block;

  width: 100%;
  min-width: 0;
  height: 3.2rem;

  padding: 0 1rem 0 2.9rem;

  border: 1px solid var(--color-border);
  border-radius: 0.75rem;

  outline: none;

  background: rgba(255, 255, 255, 0.78);
  color: var(--color-text);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.78rem;

  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    background 0.25s ease;
}
.input-wrapper input::placeholder {
  color: #aaa39a;
}

.input-wrapper input:hover {
  background: var(--color-white);
}

.input-wrapper input:focus {
  border-color: var(--color-accent);
  background: var(--color-white);

  box-shadow:
    0 0 0 3px rgba(169, 154, 130, 0.12);
}

/* =====================================================
   Mostrar / ocultar contraseña
   ===================================================== */

.password-toggle {
  position: absolute;
  right: 0.85rem;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 2rem;
  height: 2rem;

  padding: 0;

  border: 0;
  background: transparent;

  color: var(--color-text-soft);

  cursor: pointer;

  transition:
    color 0.2s ease;
}

.password-toggle:hover {
  color: var(--color-text);
}

.password-toggle svg {
  width: 1.15rem;
  height: 1.15rem;
}

.input-wrapper input[type='password'],
.input-wrapper input[type='text'] {
  padding-right: 3rem;
}

/* =====================================================
   Botón
   ===================================================== */

.login-button {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 3.2rem;

  margin-top: 0.5rem;

  border: 1px solid var(--color-text);
  border-radius: 0.75rem;

  background: var(--color-text);
  color: var(--color-white);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.68rem;
  font-weight: 500;

  letter-spacing: 0.16em;
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.login-button:hover:not(:disabled) {
  background: #3d3833;
  border-color: #3d3833;

  transform: translateY(-2px);

  box-shadow:
    0 0.5rem 1.5rem rgba(74, 68, 61, 0.16);
}

.login-button:active:not(:disabled) {
  transform: translateY(0);
}

.login-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.login-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* =====================================================
   Footer
   ===================================================== */

.login-footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  margin-top: 2.5rem;
}

.login-footer__line {
  flex: 1;

  height: 1px;

  background: var(--color-border);
}

.login-footer p {
  flex-shrink: 0;

  margin: 0;

  color: var(--color-text-soft);

  font-family:
    'Montserrat',
    'Helvetica Neue',
    Arial,
    sans-serif;

  font-size: 0.55rem;
  font-weight: 400;

  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* =====================================================
   Tablet
   ===================================================== */

@media (max-width: 768px) {
  .login {
    padding: 1.5rem;
  }

  .login-card {
    padding: 2.75rem 2.5rem 2.25rem;
  }
}

/* =====================================================
   Móvil
   ===================================================== */

@media (max-width: 480px) {
  .login {
    width: 100%;
    min-height: 100svh;

    padding: 0.11rem;

    overflow-x: hidden;
  }

  .login-card {
    width: 100%;
    max-width: 27rem;

    margin: 0 auto;

    padding: 2.5rem 1.5rem 2rem;

    border-radius: 1.25rem;
  }

  .login-header__title {
    font-size: clamp(2.6rem, 14vw, 3.5rem);
  }

  .login-form {
    width: 100%;
    margin-top: 2.25rem;
  }

  .form-field {
    width: 100%;
    min-width: 0;
  }

  .login-button {
    width: 100%;
  }

  .login-footer {
    width: 100%;
    margin-top: 2.25rem;
  }

  .login__decoration {
    width: 15rem;
    height: 15rem;
  }

  .login__decoration--top {
    top: -9rem;
    right: -7rem;
  }

  .login__decoration--bottom {
    bottom: -9rem;
    left: -7rem;
  }
}

/* =====================================================
   Pantallas muy pequeñas
   ===================================================== */

@media (max-width: 360px) {
  .login {
    padding: 0.75rem;
  }

  .login-card {
    padding: 2.25rem 1.25rem 1.75rem;
  }

  .login-header__title {
    font-size: 2.5rem;
  }

  .login-form {
    gap: 1rem;
  }
}

/* =====================================================
   Menos movimiento
   ===================================================== */

@media (prefers-reduced-motion: reduce) {
  .login-button,
  .input-wrapper input,
  .password-toggle {
    transition: none;
  }
}
</style>