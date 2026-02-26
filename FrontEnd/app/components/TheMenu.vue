<script setup lang="ts">
import { computed } from 'vue'
import type { NavigationMenuItem } from "@nuxt/ui"
import { isProtocolCreated } from '~/utils/protocolStorage'

// Check if protocol is created
const protocolCreated = computed(() => isProtocolCreated())

const items = computed<NavigationMenuItem[][]>(() => {
  const menuItems: NavigationMenuItem[] = [
    {
      label: "Loo protokoll",
      icon: "i-lucide-plus-circle",
      to: "/create-protocol",
    },
  ]

  if (protocolCreated.value) {
    menuItems.push({
      label: "Lauakohtuniku protokoll",
      icon: "i-lucide-file-text",
      to: "/game",
    })
  }

  menuItems.push({
    label: "Protokollid",
    icon: "i-lucide-clipboard-list",
    to: "/protocols",
  })

  // Tuleks eemaldada  peale testimist
  menuItems.push({
    label: "Pealtvaataja",
    icon: "i-lucide-eye",
    to: "/spectator",
  })

  return [menuItems]
})
</script>

<template>
  <div class="bg-white border-b border-gray-200 shadow-sm print:hidden">
    <UNavigationMenu color="neutral" :items="items" class="w-full py-2" />
  </div>
</template>
