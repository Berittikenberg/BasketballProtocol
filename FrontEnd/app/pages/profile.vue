<template>
  <div class="min-h-screen bg-gray-100 py-8">
    <div class="max-w-2xl mx-auto px-4">
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Kasutaja andmed</h1>

      <div class="bg-white rounded-xl shadow p-6 space-y-6">

        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">Kasutajanimi</label>
          <input
            v-model="formData.username"
            type="text"
            disabled
            class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
            placeholder="Kasutajanimi"
          />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">Eesnimi</label>
          <input
            v-model="formData.firstName"
            type="text"
            :disabled="!isEditing"
            :class="[
              'w-full px-4 py-2 border rounded-lg focus:outline-none',
              isEditing
                ? 'border-gray-300 focus:border-blue-500'
                : 'border-gray-300 bg-gray-100 text-gray-600 cursor-not-allowed'
            ]"
            placeholder="Eesnimi"
          />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">Perekonnanimi</label>
          <input
            v-model="formData.lastName"
            type="text"
            :disabled="!isEditing"
            :class="[
              'w-full px-4 py-2 border rounded-lg focus:outline-none',
              isEditing
                ? 'border-gray-300 focus:border-blue-500'
                : 'border-gray-300 bg-gray-100 text-gray-600 cursor-not-allowed'
            ]"
            placeholder="Perekonnanimi"
          />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">E-post</label>
          <input
            v-model="formData.email"
            type="email"
            :disabled="!isEditing"
            :class="[
              'w-full px-4 py-2 border rounded-lg focus:outline-none',
              isEditing
                ? 'border-gray-300 focus:border-blue-500'
                : 'border-gray-300 bg-gray-100 text-gray-600 cursor-not-allowed'
            ]"
            placeholder="E-post"
          />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">Organisatsioon</label>
          <input
            v-model="formData.organization"
            type="text"
            disabled
            class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
            placeholder="Organisatsioon"
          />
        </div>

        <div class="flex flex-col gap-3 pt-4">
          <button
            @click="handleUpdate"
            class="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md hover:shadow-lg"
          >
            {{ isEditing ? 'Salvesta' : 'Muuda' }}
          </button>
          <button
            @click="handleLogout"
            class="w-full px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-lg hover:from-gray-800 hover:to-gray-900 transition-all font-medium shadow-md hover:shadow-lg"
          >
            Logi välja
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const auth = useAuth()

const isEditing = ref(false)

const formData = ref({
  username: '',
  firstName: '',
  lastName: '',
  email: '',
  organization: ''
})

function loadUserProfile() {
  if (auth.userProfile.value) {
    formData.value = {
      username: auth.userProfile.value.username || '',
      firstName: auth.userProfile.value.firstName || '',
      lastName: auth.userProfile.value.lastName || '',
      email: auth.userProfile.value.email || '',
      organization: auth.userProfile.value.organization || ''
    }
  } else {
    router.push('/login')
  }
}

onMounted(() => {
  if (auth.isAuthenticated.value) {
    auth.loadUserProfile().then(() => {
      loadUserProfile()
    })
  } else {
    router.push('/login')
  }
})

watch(() => auth.userProfile.value, (newProfile) => {
  if (newProfile) {
    loadUserProfile()
  }
}, { immediate: true })

function handleUpdate() {
  if (!auth.isAuthenticated.value) {
    router.push('/login')
    return
  }

  // Kui praegu ei ole muutmisrežiimis, lihtsalt lülita see sisse
  if (!isEditing.value) {
    isEditing.value = true
    return
  }

  // Kui juba muutmisrežiimis, siis salvestame muudatused
  auth.fetchWithToken('users/me', {
    method: 'PUT',
    body: {
      firstName: formData.value.firstName,
      lastName: formData.value.lastName,
      email: formData.value.email,
      organization: formData.value.organization,
      username: formData.value.username,
    }
  }).then((updatedProfile) => {
    auth.userProfile.value = updatedProfile as any
    isEditing.value = false
  }).catch((error) => {
    console.error('Failed to update profile', error)
  })
}

function handleLogout() {
  auth.logOut()
}
</script>

