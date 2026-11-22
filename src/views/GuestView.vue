
<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseModal from '../components/common/BaseModal.vue'

type InvitationResponse = 'pending' | 'accepted' | 'declined'

interface Guest {
  id: number
  name: string
  phone: string
  guestCount: number
  confirmed: boolean
  accepted: boolean | null
}

const guests = ref<Guest[]>([
  {
    id: 1,
    name: 'Juan Pérez',
    phone: '951 123 4567',
    guestCount: 2,
    confirmed: true,
    accepted: true,
  },
  {
    id: 2,
    name: 'María López',
    phone: '951 234 5678',
    guestCount: 1,
    confirmed: false,
    accepted: null,
  },
  {
    id: 3,
    name: 'Carlos Hernández',
    phone: '951 345 6789',
    guestCount: 3,
    confirmed: true,
    accepted: false,
  },
  {
    id: 4,
    name: 'Ana García',
    phone: '951 456 7890',
    guestCount: 2,
    confirmed: true,
    accepted: true,
  },
])

const currentPage = ref(1)
const itemsPerPage = 5

// Modal de crear / editar
const showModal = ref(false)
const editingGuest = ref<Guest | null>(null)

// Modal de confirmación para eliminar
const showDeleteModal = ref(false)
const guestToDelete = ref<Guest | null>(null)

// Modal de confirmación para enviar WhatsApp
const showSendModal = ref(false)
const guestToSend = ref<Guest | null>(null)

const form = ref({
  name: '',
  phone: '',
  guestCount: 1,
  response: 'pending' as InvitationResponse,
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(guests.value.length / itemsPerPage)),
)

const paginatedGuests = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage

  return guests.value.slice(start, start + itemsPerPage)
})

const sendMessage = computed(() => {
  if (!guestToSend.value) return ''

  return `¡Hola, ${guestToSend.value.name}! Nos encantaría que nos acompañaras en un día tan especial para nosotros. Te compartimos nuestra invitación de boda. Nos gustaría saber si podrás asistir. ¡Esperamos verte pronto!`
})

const resetForm = () => {
  form.value = {
    name: '',
    phone: '',
    guestCount: 1,
    response: 'pending',
  }
}

const openCreateModal = () => {
  editingGuest.value = null
  resetForm()
  showModal.value = true
}

const openEditModal = (guest: Guest) => {
  editingGuest.value = guest

  form.value = {
    name: guest.name,
    phone: guest.phone,
    guestCount: guest.guestCount,
    response: !guest.confirmed
      ? 'pending'
      : guest.accepted
        ? 'accepted'
        : 'declined',
  }

  showModal.value = true
}

const saveGuest = () => {
  if (!form.value.name.trim()) return

  const confirmed = form.value.response !== 'pending'

  const accepted =
    form.value.response === 'pending'
      ? null
      : form.value.response === 'accepted'

  if (editingGuest.value) {
    const index = guests.value.findIndex(
      (guest) => guest.id === editingGuest.value?.id,
    )

    if (index !== -1) {
      guests.value[index] = {
        ...editingGuest.value,
        name: form.value.name.trim(),
        phone: form.value.phone.trim(),
        guestCount: Math.max(1, form.value.guestCount),
        confirmed,
        accepted,
      }
    }
  } else {
    guests.value.push({
      id: Date.now(),
      name: form.value.name.trim(),
      phone: form.value.phone.trim(),
      guestCount: Math.max(1, form.value.guestCount),
      confirmed,
      accepted,
    })
  }

  showModal.value = false
  editingGuest.value = null
  resetForm()
}

const openDeleteModal = (guest: Guest) => {
  guestToDelete.value = guest
  showDeleteModal.value = true
}

const confirmDelete = () => {
  if (!guestToDelete.value) return

  guests.value = guests.value.filter(
    (guest) => guest.id !== guestToDelete.value?.id,
  )

  showDeleteModal.value = false
  guestToDelete.value = null

  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value
  }
}

const openSendModal = (guest: Guest) => {
  guestToSend.value = guest
  showSendModal.value = true
}

const confirmSendMessage = () => {
  if (!guestToSend.value) return

  const phone = guestToSend.value.phone.replace(/\D/g, '')

  if (!phone) return

  // México: se agrega el código de país cuando no está incluido.
  const internationalPhone =
    phone.startsWith('52') ? phone : `52${phone}`

  const url = `https://wa.me/${internationalPhone}?text=${encodeURIComponent(sendMessage.value)}`

  window.open(url, '_blank', 'noopener,noreferrer')

  showSendModal.value = false
  guestToSend.value = null
}

const getStatusLabel = (guest: Guest) => {
  if (!guest.confirmed) return 'Pendiente'
  return guest.accepted ? 'Aceptó' : 'No asistirá'
}

const getStatusClass = (guest: Guest) => {
  if (!guest.confirmed) return 'status--pending'
  return guest.accepted ? 'status--accepted' : 'status--declined'
}

const goToPreviousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const goToNextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}
</script>

<template>
  <main class="management">
    <div class="management__container">
      <!-- Header -->
      <header class="management__header">
        <div>
          <span class="management__eyebrow">
            Nuestra boda
          </span>

          <h1 class="management__title">
            Invitados
          </h1>

          <p class="management__description">
            Administra la lista de personas que nos acompañarán
            en este día tan especial.
          </p>
        </div>

        <div class="management__header-actions">
          <button
            type="button"
            class="button button--secondary"
            @click="$router.push('/users')"
          >
            Usuarios
          </button>

          <button
            type="button"
            class="button button--primary"
            @click="openCreateModal"
          >
            <span class="button__plus">+</span>
            Nuevo invitado
          </button>
        </div>
      </header>

      <!-- Guest list -->
      <section class="guest-card">
        <div class="guest-card__top">
          <div>
            <h2>Lista de invitados</h2>
            <p>{{ guests.length }} invitados registrados</p>
          </div>
        </div>

        <div class="table-wrapper">
          <table class="guest-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Confirmación</th>
                <th class="table-actions-column">Acciones</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="guest in paginatedGuests"
                :key="guest.id"
              >
                <td>
                  <span class="guest-name">
                    {{ guest.name }}
                  </span>
                  <span class="guest-count">
                    {{ guest.guestCount }}
                    {{ guest.guestCount === 1 ? 'invitado' : 'invitados' }}
                  </span>
                </td>

                <td>{{ guest.phone || 'Sin teléfono' }}</td>

                <td>
                  <span
                    class="status"
                    :class="getStatusClass(guest)"
                  >
                    {{ getStatusLabel(guest) }}
                  </span>
                </td>

                <td>
                  <div class="row-actions">
                    <!-- Editar -->
                    <button
                      type="button"
                      class="icon-button"
                      title="Editar invitado"
                      aria-label="Editar invitado"
                      @click="openEditModal(guest)"
                    >
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 20h9"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                        />
                        <path
                          d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>

                    <!-- Enviar WhatsApp -->
                    <button
                      type="button"
                      class="icon-button icon-button--send"
                      title="Enviar invitación"
                      aria-label="Enviar invitación por WhatsApp"
                      :disabled="!guest.phone"
                      @click="openSendModal(guest)"
                    >
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.1-5.4A8.4 8.4 0 1 1 21 11.5Z"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M8.5 8.5c.5 2.5 2.5 4.5 5 5"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                        />
                      </svg>
                    </button>

                    <!-- Eliminar -->
                    <button
                      type="button"
                      class="icon-button icon-button--danger"
                      title="Eliminar invitado"
                      aria-label="Eliminar invitado"
                      @click="openDeleteModal(guest)"
                    >
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 7h16"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                        />
                        <path
                          d="M10 11v6M14 11v6"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                        />
                        <path
                          d="M6 7l1 14h10l1-14M9 7V4h6v3"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>

              <tr v-if="paginatedGuests.length === 0">
                <td colspan="4" class="empty-state">
                  No hay invitados registrados.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <footer class="pagination">
          <span class="pagination__info">
            Página {{ currentPage }} de {{ totalPages }}
          </span>

          <div class="pagination__buttons">
            <button
              type="button"
              class="pagination__button"
              :disabled="currentPage === 1"
              aria-label="Página anterior"
              @click="goToPreviousPage"
            >
              ←
            </button>

            <button
              type="button"
              class="pagination__button"
              :disabled="currentPage === totalPages"
              aria-label="Página siguiente"
              @click="goToNextPage"
            >
              →
            </button>
          </div>
        </footer>
      </section>
    </div>

    <!-- Modal crear / editar -->
    <BaseModal
      v-model="showModal"
      :title="editingGuest ? 'Editar invitado' : 'Nuevo invitado'"
      :description="
        editingGuest
          ? 'Actualiza la información y el estado de la invitación.'
          : 'Agrega una nueva persona a la lista de invitados.'
      "
    >
      <form class="guest-form" @submit.prevent="saveGuest">
        <div class="form-field">
          <label for="guest-name">Nombre</label>
          <input
            id="guest-name"
            v-model="form.name"
            type="text"
            placeholder="Nombre completo"
            autocomplete="name"
            required
          />
        </div>

        <div class="form-field">
          <label for="guest-phone">Teléfono</label>
          <input
            id="guest-phone"
            v-model="form.phone"
            type="tel"
            placeholder="951 123 4567"
            autocomplete="tel"
          />
        </div>

        <div class="form-field">
          <label for="guest-count">Número de invitados</label>
          <input
            id="guest-count"
            v-model.number="form.guestCount"
            type="number"
            min="1"
            max="99"
            required
          />
          <small>
            Cantidad de personas contempladas en esta invitación.
          </small>
        </div>

        <div class="form-field">
          <label for="guest-response">Respuesta a la invitación</label>
          <select
            id="guest-response"
            v-model="form.response"
          >
            <option value="pending">
              Pendiente de confirmar
            </option>
            <option value="accepted">
              Sí, asistirá
            </option>
            <option value="declined">
              No, no asistirá
            </option>
          </select>
          <small>
            Selecciona si el invitado ya respondió y cuál fue su decisión.
          </small>
        </div>

        <div class="form-actions">
          <button
            type="button"
            class="button button--secondary"
            @click="showModal = false"
          >
            Cancelar
          </button>

          <button
            type="submit"
            class="button button--primary"
          >
            {{ editingGuest ? 'Guardar cambios' : 'Crear invitado' }}
          </button>
        </div>
      </form>
    </BaseModal>

    <!-- Modal eliminar -->
    <BaseModal
      v-model="showDeleteModal"
      title="Eliminar invitado"
      description="Esta acción eliminará al invitado de tu lista."
    >
      <div class="confirmation-content">
        <p>
          ¿Estás seguro de que deseas eliminar a
          <strong>{{ guestToDelete?.name }}</strong>?
        </p>

        <div class="form-actions">
          <button
            type="button"
            class="button button--secondary"
            @click="showDeleteModal = false"
          >
            Cancelar
          </button>

          <button
            type="button"
            class="button button--danger"
            @click="confirmDelete"
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    </BaseModal>

    <!-- Modal enviar invitación -->
    <BaseModal
      v-model="showSendModal"
      title="Enviar invitación"
      description="Se abrirá WhatsApp para que puedas enviar el mensaje."
    >
      <div class="confirmation-content">
        <p>
          ¿Deseas preparar el envío de la invitación para
          <strong>{{ guestToSend?.name }}</strong>?
        </p>

        <div class="message-preview">
          <span class="message-preview__label">
            Vista previa del mensaje
          </span>

          <p>{{ sendMessage }}</p>
        </div>

        <p class="confirmation-note">
          Destinatario: {{ guestToSend?.phone }}
        </p>

        <div class="form-actions">
          <button
            type="button"
            class="button button--secondary"
            @click="showSendModal = false"
          >
            Cancelar
          </button>

          <button
            type="button"
            class="button button--primary"
            :disabled="!guestToSend?.phone"
            @click="confirmSendMessage"
          >
            Enviar por WhatsApp
          </button>
        </div>
      </div>
    </BaseModal>
  </main>
</template>

<style scoped>
.management {
  min-height: 100dvh;
  width: 100%;
  padding: 3rem 1.5rem;
  background:
    radial-gradient(
      circle at 10% 10%,
      rgba(169, 154, 130, 0.08),
      transparent 28%
    ),
    #fffff0;
  color: #4a443d;
}

.management__container {
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
}

.management__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2rem;
}

.management__eyebrow {
  color: #a99a82;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.management__title {
  margin: 0.35rem 0 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(3rem, 6vw, 4.5rem);
  font-weight: 500;
  line-height: 0.9;
}

.management__description {
  max-width: 32rem;
  margin: 0.8rem 0 0;
  color: #746d63;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
  line-height: 1.7;
}

.management__header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.8rem;
  padding: 0.75rem 1.15rem;
  border-radius: 999px;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button--primary {
  border: 1px solid #a99a82;
  background: #a99a82;
  color: #fff;
}

.button--primary:hover:not(:disabled) {
  background: #91836d;
  border-color: #91836d;
}

.button--secondary {
  border: 1px solid #d5cec0;
  background: transparent;
  color: #4a443d;
}

.button--secondary:hover {
  background: #f8f5ed;
}

.button--danger {
  border: 1px solid #a66d65;
  background: #a66d65;
  color: #fff;
}

.button--danger:hover {
  background: #8e5b54;
}

.button__plus {
  font-size: 1.1rem;
  line-height: 1;
}

.guest-card {
  overflow: hidden;
  border: 1px solid #e2ddd3;
  border-radius: 1.25rem;
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 1rem 3rem rgba(74, 68, 61, 0.06);
}

.guest-card__top {
  padding: 1.5rem 1.5rem 1.25rem;
  border-bottom: 1px solid #ebe6dd;
}

.guest-card__top h2 {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 500;
}

.guest-card__top p {
  margin: 0.25rem 0 0;
  color: #8b847a;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.guest-table {
  width: 100%;
  border-collapse: collapse;
}

.guest-table th,
.guest-table td {
  padding: 1rem 1.25rem;
  text-align: left;
  border-bottom: 1px solid #eee9e1;
}

.guest-table th {
  color: #8b847a;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.guest-table td {
  color: #746d63;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.72rem;
}

.guest-name {
  display: block;
  color: #4a443d;
  font-weight: 600;
}

.guest-count {
  display: block;
  margin-top: 0.25rem;
  color: #9b9388;
  font-size: 0.62rem;
}

.table-actions-column {
  width: 9rem;
}

.row-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.icon-button {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.1rem;
  height: 2.1rem;
  border: 1px solid #ddd6ca;
  border-radius: 50%;
  background: #fff;
  color: #746d63;
  cursor: pointer;
  transition: all 0.2s ease;
}

.icon-button:hover {
  background: #f8f5ed;
  color: #4a443d;
}

.icon-button--send:hover {
  color: #617c61;
  border-color: #b8c9b4;
  background: #f1f6ef;
}

.icon-button--danger:hover {
  color: #9b625c;
  border-color: #d8b8b3;
  background: #fbf4f2;
}

.icon-button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.icon-button svg {
  width: 1rem;
  height: 1rem;
}

.status {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.58rem;
  font-weight: 600;
  white-space: nowrap;
}

.status--accepted {
  background: #edf2eb;
  color: #63745d;
}

.status--declined {
  background: #f7ecea;
  color: #9b625c;
}

.status--pending {
  background: #f5efe3;
  color: #8b795d;
}

.empty-state {
  padding: 3rem !important;
  text-align: center !important;
  color: #a09a91 !important;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
}

.pagination__info {
  color: #8b847a;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
}

.pagination__buttons {
  display: flex;
  gap: 0.4rem;
}

.pagination__button {
  width: 2.2rem;
  height: 2.2rem;
  border: 1px solid #ddd6ca;
  border-radius: 50%;
  background: #fff;
  color: #4a443d;
  cursor: pointer;
}

.pagination__button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* Formulario */

.guest-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  min-width: 0;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
  min-width: 0;
}

.form-field label {
  color: #5e574f;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
}

.form-field input,
.form-field select {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  height: 2.9rem;
  padding: 0 0.9rem;
  border: 1px solid #ddd6ca;
  border-radius: 0.7rem;
  outline: none;
  background: #fff;
  color: #4a443d;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  transition: border-color 0.2s ease;
}

.form-field input:focus,
.form-field select:focus {
  border-color: #a99a82;
}

.form-field input::placeholder {
  color: #b0aaa1;
}

.form-field small {
  color: #999187;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.6rem;
  line-height: 1.5;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.5rem;
}

/* Modales de confirmación */

.confirmation-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  min-width: 0;
  color: #746d63;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  line-height: 1.7;
}

.confirmation-content > p {
  margin: 0;
}

.confirmation-content strong {
  color: #4a443d;
  font-weight: 600;
}

.message-preview {
  padding: 1rem;
  border: 1px solid #e2ddd3;
  border-radius: 0.8rem;
  background: #faf8f3;
  overflow-wrap: anywhere;
}

.message-preview__label {
  display: block;
  margin-bottom: 0.5rem;
  color: #a99a82;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.message-preview p {
  margin: 0;
  color: #746d63;
  line-height: 1.7;
}

.confirmation-note {
  color: #999187;
  font-size: 0.65rem;
}

@media (max-width: 700px) {
  .management {
    padding: 2rem 1rem;
  }

  .management__header {
    align-items: stretch;
    flex-direction: column;
    gap: 1.5rem;
  }

  .management__header-actions {
    width: 100%;
  }

  .management__header-actions .button {
    flex: 1;
  }

  .guest-table th,
  .guest-table td {
    padding: 0.9rem 0.75rem;
  }

  .guest-table th {
    font-size: 0.55rem;
  }

  .guest-table td {
    font-size: 0.65rem;
  }

  .row-actions {
    gap: 0.3rem;
  }

  .icon-button {
    width: 1.9rem;
    height: 1.9rem;
  }
}

@media (max-width: 480px) {
  .management {
    padding: 1.75rem 0.85rem;
  }

  .management__title {
    font-size: 3.4rem;
  }

  .management__description {
    font-size: 0.72rem;
  }

  .management__header-actions {
    gap: 0.5rem;
  }

  .management__header-actions .button {
    padding: 0.7rem 0.65rem;
    font-size: 0.62rem;
  }

  .guest-card {
    border-radius: 1rem;
  }

  .guest-card__top {
    padding: 1.2rem 1rem;
  }

  .guest-card__top h2 {
    font-size: 1.6rem;
  }

  .table-wrapper {
    overflow-x: auto;
  }

  .guest-table {
    min-width: 510px;
  }

  .guest-table th,
  .guest-table td {
    padding: 0.85rem 0.7rem;
  }

  .pagination {
    gap: 1rem;
    padding: 1rem;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions .button {
    width: 100%;
  }
}
</style>
