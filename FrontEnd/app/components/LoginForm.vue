<template>
    <div class="flex items-start justify-center min-h-screen bg-neutral-100 dark:bg-neutral-900 px-4 pt-12">
      <div class="w-full max-w-md bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl shadow-lg p-6 space-y-8">
        
        <!-- Pealkiri -->
        <div class="space-y-1 text-center">
          <h1 class="text-2xl font-semibold tracking-tight">Tere tulemast tagasi</h1>
          <p class="text-sm text-neutral-500 dark:text-neutral-400">
            Sisestage oma andmed, et kontole sisse logida
          </p>
        </div>
  
        <!-- Vorm -->
        <UForm :state="user" class="space-y-6" @submit="submit">
  
          <!-- Username -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Kasutajanimi</label>
            <div class="flex items-center gap-3">
              <Icon name="lucide:user" class="size-5 text-neutral-500" />
              <UInput
                v-model="user.username"
                placeholder="Sisestage oma kasutajanimi"
                class="flex-1 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-neutral-100"
              />
            </div>
          </div>
  
          <!-- Password -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Parool</label>
            <div class="flex items-center gap-3">
              <Icon name="lucide:lock" class="size-5 text-neutral-500" />
              <UInput
                v-model="user.password"
                type="password"
                placeholder="Sisestage oma parool"
                class="flex-1 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-neutral-100"
              />
            </div>
          </div>
  
          <!-- Nupp -->
          <div class="pt-2">
            <UButton
              type="submit"
              block
              :loading="loading"
              class="bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              {{ loading ? "Logitakse sisse..." : "Logi sisse" }}
            </UButton>
          </div>
  
          <!-- Viga -->
          <div v-if="showError" class="text-red-500 text-sm text-center">
            Sisselogimine ebaõnnestus. Palun kontrollige oma andmeid.
          </div>
        </UForm>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from "vue";
  import type { User } from "~/types/user";
  
  const auth = useAuth();
  const user = ref<User>({ username: "", password: "" });
  const showError = ref(false);
  const loading = ref(false);
  
  const submit = async () => {
    loading.value = true;
    showError.value = false;
  
    const success = await auth.logIn(user.value);
    loading.value = false;
  
    if (success) {
      await navigateTo("/protocols");
    } else {
      showError.value = true;
    }
  };
  </script>