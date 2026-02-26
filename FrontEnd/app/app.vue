<template>
  <div>
    <NuxtRouteAnnouncer />
    <div class="relative">
      <div class="sticky top-0 z-50 bg-white print:hidden">
        <div class="relative">
          <div v-if="auth.isAuthenticated.value" class="absolute top-4 right-4 z-10">
            <UserProfileHeader />
          </div>
          <TheMenu v-if="auth.isAuthenticated.value" />
        </div>
      </div>
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
import TheMenu from '~/components/TheMenu.vue'
import UserProfileHeader from '~/components/UserProfileHeader.vue'

const auth = useAuth()
</script>