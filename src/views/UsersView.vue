<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseModal from '../components/common/BaseModal.vue'

interface User {
  id: number
  username: string
  email: string
  role: string
}

const users = ref<User[]>([
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    role: 'Administrador',
  },
  {
    id: 2,
    username: 'america',
    email: 'america@example.com',
    role: 'Usuario',
  },
  {
    id: 3,
    username: 'sua',
    email: 'sua@example.com',
    role: 'Usuario',
  },
])

const currentPage = ref(1)
const itemsPerPage = 5

const showModal = ref(false)
const editingUser = ref<User | null>(null)

const form = ref({
  username: '',
  email: '',
  role: 'Usuario',
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(users.value.length / itemsPerPage)),
)

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage

  return users.value.slice(start, start + itemsPerPage)
})

const resetForm = () => {
  form.value = {
    username: '',
    email: '',
    role: 'Usuario',
  }
}

const openCreateModal = () => {
  editingUser.value = null
  resetForm()
  showModal.value = true
}

const openEditModal = (user: User) => {
  editingUser.value = user

  form.value = {
    username: user.username,
    email: user.email,
    role: user.role,
  }

  showModal.value = true
}

const saveUser = () => {
  if (!form.value.username.trim()) {
    return
  }

  if (editingUser.value) {
    const index = users.value.findIndex(
      (user) => user.id === editingUser.value?.id,
    )

    if (index !== -1) {
      users.value[index] = {
        ...editingUser.value,
        ...form.value,
      }
    }
  } else {
    users.value.push({
      id: Date.now(),
      ...form.value,
    })
  }

  showModal.value = false
  editingUser.value = null
  resetForm()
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
      <header class="management__header">
        <div>
          <span class="management__eyebrow">
            Administración
          </span>

          <h1 class="management__title">
            Usuarios
          </h1>

          <p class="management__description">
            Administra los usuarios que tienen acceso
            a la invitación.
          </p>
        </div>

        <div class="management__header-actions">
          <button
            type="button"
            class="button button--secondary"
            @click="$router.push('/guests')"
          >
            Invitados
          </button>

          <button
            type="button"
            class="button button--primary"
            @click="openCreateModal"
          >
            <span>+</span>
            Nuevo usuario
          </button>
        </div>
      </header>

      <section class="user-card">
        <div class="user-card__top">
          <div>
            <h2>Lista de usuarios</h2>

            <p>
              {{ users.length }} usuarios registrados
            </p>
          </div>
        </div>

      <div class="table-wrapper">
  <!-- Escritorio -->
  <table class="user-table">
    <thead>
      <tr>
        <th>Usuario</th>
        <th>Email</th>
      </tr>
    </thead>

    <tbody>
      <tr
        v-for="user in paginatedUsers"
        :key="user.id"
      >
        <td>
          <span class="user-name">
            {{ user.username }}
          </span>
        </td>

        <td>{{ user.email }}</td>
      </tr>

      <tr v-if="paginatedUsers.length === 0">
        <td colspan="2" class="empty-state">
          No hay usuarios registrados.
        </td>
      </tr>
    </tbody>
  </table>

  <!-- Móvil -->
  <div class="user-list">
    <article
      v-for="user in paginatedUsers"
      :key="user.id"
      class="user-item"
    >
      <div class="user-item__avatar">
        {{ user.username.charAt(0).toUpperCase() }}
      </div>

      <div class="user-item__info">
        <span class="user-item__name">
          {{ user.username }}
        </span>

        <span class="user-item__email">
          {{ user.email }}
        </span>
      </div>
    </article>

    <p
      v-if="paginatedUsers.length === 0"
      class="empty-state"
    >
      No hay usuarios registrados.
    </p>
  </div>
</div>

        <footer class="pagination">
          <span class="pagination__info">
            Página {{ currentPage }} de {{ totalPages }}
          </span>

          <div class="pagination__buttons">
            <button
              type="button"
              class="pagination__button"
              :disabled="currentPage === 1"
              @click="goToPreviousPage"
            >
              ←
            </button>

            <button
              type="button"
              class="pagination__button"
              :disabled="currentPage === totalPages"
              @click="goToNextPage"
            >
              →
            </button>
          </div>
        </footer>
      </section>
    </div>

    <BaseModal
      v-model="showModal"
      :title="
        editingUser
          ? 'Editar usuario'
          : 'Nuevo usuario'
      "
      :description="
        editingUser
          ? 'Actualiza la información del usuario.'
          : 'Crea un nuevo usuario para acceder al sistema.'
      "
    >
      <form class="user-form" @submit.prevent="saveUser">
        <div class="form-field">
          <label for="username">
            Usuario
          </label>

          <input
            id="username"
            v-model="form.username"
            type="text"
            placeholder="Nombre de usuario"
            required
          />
        </div>

        <div class="form-field">
          <label for="user-email">
            Email
          </label>

          <input
            id="user-email"
            v-model="form.email"
            type="email"
            placeholder="correo@example.com"
          />
        </div>

        <div class="form-field">
          <label for="user-role">
            Rol
          </label>

          <select
            id="user-role"
            v-model="form.role"
          >
            <option value="Usuario">
              Usuario
            </option>

            <option value="Administrador">
              Administrador
            </option>
          </select>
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
            {{ editingUser ? 'Guardar cambios' : 'Crear usuario' }}
          </button>
        </div>
      </form>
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
      circle at 90% 10%,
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
  gap: 0.75rem;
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

  cursor: pointer;
}

.button--primary {
  border: 1px solid #a99a82;
  background: #a99a82;
  color: #fff;
}

.button--secondary {
  border: 1px solid #d5cec0;
  background: transparent;
  color: #4a443d;
}

.user-card {
  overflow: hidden;

  border: 1px solid #e2ddd3;
  border-radius: 1.25rem;

  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 1rem 3rem rgba(74, 68, 61, 0.06);
}

.user-card__top {
  padding: 1.5rem;
  border-bottom: 1px solid #ebe6dd;
}

.user-card__top h2 {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 500;
}

.user-card__top p {
  margin: 0.25rem 0 0;
  color: #8b847a;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
}

/* ===================================
   Tabla de usuarios - Escritorio
=================================== */

.table-wrapper {
  width: 100%;
  overflow: hidden;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
}

.user-table th,
.user-table td {
  padding: 1.15rem 1.5rem;
  text-align: left;
  border-bottom: 1px solid #eee9e1;
}

.user-table th {
  color: #8b847a;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.user-table td {
  color: #746d63;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
}

.user-name {
  color: #4a443d;
  font-weight: 600;
}

/* ===================================
   Lista móvil
=================================== */

.user-list {
  display: none;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;

  padding: 1rem 1.15rem;

  border-bottom: 1px solid #eee9e1;
}

.user-item:last-child {
  border-bottom: none;
}

.user-item__avatar {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.8rem;
  height: 2.8rem;
  flex-shrink: 0;

  border-radius: 50%;

  background: #f2ede3;
  color: #917e60;

  font-family: 'Cormorant Garamond', serif;
  font-size: 1.35rem;
  font-weight: 600;
}

.user-item__info {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.user-item__name {
  color: #4a443d;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
}

.user-item__email {
  color: #8b847a;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.68rem;
  overflow-wrap: anywhere;
}

.empty-state {
  padding: 2.5rem 1rem !important;
  text-align: center !important;
  color: #a09a91 !important;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
}

/* ===================================
   Responsive
=================================== */

@media (max-width: 700px) {
  .management {
    padding: 2rem 1rem;
  }

  .management__header {
    align-items: stretch;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .management__title {
    font-size: clamp(3rem, 12vw, 3.8rem);
  }

  .management__description {
    font-size: 0.74rem;
  }

  .management__header-actions {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    width: 100%;
    gap: 0.6rem;
  }

  .management__header-actions .button {
    min-width: 0;
    padding: 0.7rem 0.5rem;
    font-size: 0.62rem;
  }

  .user-card {
    border-radius: 1rem;
  }

  .user-card__top {
    padding: 1.2rem;
  }

  .user-card__top h2 {
    font-size: 1.6rem;
  }

  .table-wrapper {
    overflow: visible;
  }

  .user-table {
    display: none;
  }

  .user-list {
    display: block;
  }

  .pagination {
    padding: 1rem;
  }
}

@media (max-width: 380px) {
  .management {
    padding: 1.5rem 0.75rem;
  }

  .management__header-actions {
    grid-template-columns: 1fr;
  }

  .management__header-actions .button {
    width: 100%;
  }

  .user-item {
    padding: 0.9rem;
  }

  .pagination__info {
    font-size: 0.6rem;
  }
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

.user-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-field label {
  color: #5e574f;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
}

.form-field input,
.form-field select {
  width: 100%;
  height: 2.9rem;
  padding: 0 0.9rem;

  border: 1px solid #ddd6ca;
  border-radius: 0.7rem;
  outline: none;

  background: #fff;
  color: #4a443d;

  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
}

.form-field input:focus,
.form-field select:focus {
  border-color: #a99a82;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.65rem;
  margin-top: 0.5rem;
}

@media (max-width: 700px) {
  .management {
    padding: 2rem 1rem;
  }

  .management__header {
    align-items: stretch;
    flex-direction: column;
  }

  .management__header-actions {
    width: 100%;
  }

  .management__header-actions .button {
    flex: 1;
  }
}

@media (max-width: 480px) {
  .management__title {
    font-size: 3.4rem;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions .button {
    width: 100%;
  }
}
</style>