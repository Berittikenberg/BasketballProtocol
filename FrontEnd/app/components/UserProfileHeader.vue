<template>
  <div v-if="auth.isAuthenticated.value && userProfile" class="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity print:hidden" @click="navigateToProfile">
    <div class="text-right">
      <div class="text-sm font-medium text-gray-900">
        {{ userProfile.firstName }} {{ userProfile.lastName }}
      </div>
      <div class="text-xs text-gray-500">
        {{ userProfile.organization }}
      </div>
    </div>
    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const auth = useAuth()
const router = useRouter()

const userProfile = computed(() => auth.userProfile.value)

function navigateToProfile() {
  router.push('/profile')
}
</script>

