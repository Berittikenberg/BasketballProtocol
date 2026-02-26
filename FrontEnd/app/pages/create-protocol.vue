
<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-4">
    <div class="max-w-5xl mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-1">LOO PROTOKOLL</h1>
        <p class="text-sm text-gray-600">Täida kõik väljad, et luua uus mänguprotokoll</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- ÜLDANDMED Section -->
        <div class="bg-white rounded-xl shadow-lg p-5 border border-gray-100">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h2 class="text-xl font-bold text-gray-800">ÜLDANDMED</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">Protokolli number</label>
              <input
                v-model="formData.protocolNumber"
                type="text"
                readonly
                class="w-full px-3 py-2 text-sm border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                Kuupäev <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.date"
                type="date"
                required
                :min="new Date().toISOString().split('T')[0]"
                class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="errors.date ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
              />
              <p v-if="errors.date" class="text-red-500 text-xs mt-1 font-medium">{{ errors.date }}</p>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                Võistluse nimetus <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.competition"
                type="text"
                required
                placeholder="Sisesta võistluse nimetus"
                class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="errors.competition ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
              />
              <p v-if="errors.competition" class="text-red-500 text-xs mt-1 font-medium">{{ errors.competition }}</p>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                Aeg <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.time"
                type="time"
                required
                class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="errors.time ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
              />
              <p v-if="errors.time" class="text-red-500 text-xs mt-1 font-medium">{{ errors.time }}</p>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                Vanemkohtunik <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.headReferee"
                type="text"
                required
                placeholder="Sisesta vanemkohtuniku nimi"
                class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="errors.headReferee ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
              />
              <p v-if="errors.headReferee" class="text-red-500 text-xs mt-1 font-medium">{{ errors.headReferee }}</p>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                Koht <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.venue"
                type="text"
                required
                placeholder="Sisesta mängu koht"
                class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="errors.venue ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
              />
              <p v-if="errors.venue" class="text-red-500 text-xs mt-1 font-medium">{{ errors.venue }}</p>
            </div>
            <div class="col-span-1 md:col-span-2">
              <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                Kohtunikud <span class="text-red-500">*</span>
              </label>
              <div class="space-y-2">
                <div v-for="(referee, index) in formData.referees" :key="index" class="flex gap-2 items-center">
                  <input
                    v-model="formData.referees[index]"
                    type="text"
                    required
                    class="flex-1 px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    :class="errors.referees ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
                    :placeholder="`Kohtunik ${index + 1}`"
                  />
                  <button
                    v-if="formData.referees.length > 1"
                    type="button"
                    @click="removeReferee(index)"
                    class="px-2.5 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border-2 border-red-200 hover:border-red-300"
                    title="Eemalda kohtunik"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </div>
              <button
                v-if="canAddReferee()"
                type="button"
                @click="addReferee"
                class="mt-2 px-3 py-2 text-xs font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all shadow-md hover:shadow-lg flex items-center gap-1.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                LISA KOHTUNIK
              </button>
              <p v-if="errors.referees" class="text-red-500 text-xs mt-1.5 font-medium">{{ errors.referees }}</p>
            </div>
          </div>
        </div>

        <!-- VÕISTKONNAD Section -->
        <div class="bg-white rounded-xl shadow-lg p-5 border border-gray-100">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h2 class="text-xl font-bold text-gray-800">VÕISTKONNAD</h2>
          </div>
          
          <!-- Team A -->
          <div class="mb-5 p-4 bg-blue-50 rounded-lg border-2 border-blue-100">
            <h3 class="text-lg font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">A</span>
              Tiim A
            </h3>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                  Nimetus <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.teamA.name"
                  type="text"
                  required
                  placeholder="Sisesta tiimi nimetus"
                  class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  :class="errors.teamA?.name ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
                />
                <p v-if="errors.teamA?.name" class="text-red-500 text-xs mt-1 font-medium">{{ errors.teamA.name }}</p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                  Treener <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.teamA.coach"
                  type="text"
                  required
                  placeholder="Sisesta treeneri nimi"
                  class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  :class="errors.teamA?.coach ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
                />
                <p v-if="errors.teamA?.coach" class="text-red-500 text-xs mt-1 font-medium">{{ errors.teamA.coach }}</p>
              </div>
              <div>
                <button
                  v-if="!formData.teamA.showMembers"
                  type="button"
                  @click="formData.teamA.showMembers = true"
                  class="px-3 py-2 text-xs font-semibold bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all shadow-md hover:shadow-lg flex items-center gap-1.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  LISA TIIMILIIKMED
                </button>
              </div>
              
              <!-- Team A Members -->
              <div v-if="formData.teamA.showMembers" class="mt-3 p-4 bg-white rounded-lg border-2 border-blue-200">
                <h4 class="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                  TIIMILIIKMED
                </h4>
                <div class="space-y-2">
                  <div v-for="(member, index) in formData.teamA.members" :key="index" class="flex gap-2 items-center p-2 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                    <input
                      v-model="member.name"
                      type="text"
                      required
                      placeholder="Nimi"
                      class="flex-1 px-2.5 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      :class="errors.teamA?.members ? 'border-red-500 bg-white' : 'border-gray-200'"
                    />
                    <input
                      v-model="member.jerseyNumber"
                      type="text"
                      required
                      placeholder="Särgi nr"
                      class="w-24 px-2.5 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      :class="errors.teamA?.members ? 'border-red-500 bg-white' : 'border-gray-200'"
                    />
                    <label class="flex items-center gap-1.5 px-2.5 py-2 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
                      <input
                        v-model="member.inGame"
                        type="checkbox"
                        @change="updateInGameCount('teamA')"
                        :disabled="!canSelectPlayer('teamA', member.inGame)"
                        class="w-3.5 h-3.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span class="text-xs font-medium text-gray-700">Mängus</span>
                    </label>
                    <button
                      type="button"
                      @click="removeTeamMember('teamA', index)"
                      class="px-2.5 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border-2 border-red-200 hover:border-red-300"
                      title="Eemalda mängija"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  @click="addTeamMember('teamA')"
                  :disabled="formData.teamA.members.length >= 12"
                  class="mt-3 px-3 py-2 text-xs font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none flex items-center gap-1.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  LISA MÄNGIJA
                </button>
                <p v-if="errors.teamA?.members" class="text-red-500 text-xs mt-2 font-medium">{{ errors.teamA.members }}</p>
              </div>
            </div>
          </div>

          <!-- Team B -->
          <div class="p-4 bg-red-50 rounded-lg border-2 border-red-100">
            <h3 class="text-lg font-bold text-red-800 mb-3 flex items-center gap-2">
              <span class="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">B</span>
              Tiim B
            </h3>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                  Nimetus <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.teamB.name"
                  type="text"
                  required
                  placeholder="Sisesta tiimi nimetus"
                  class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  :class="errors.teamB?.name ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
                />
                <p v-if="errors.teamB?.name" class="text-red-500 text-xs mt-1 font-medium">{{ errors.teamB.name }}</p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-700 mb-1.5">
                  Treener <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.teamB.coach"
                  type="text"
                  required
                  placeholder="Sisesta treeneri nimi"
                  class="w-full px-3 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  :class="errors.teamB?.coach ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'"
                />
                <p v-if="errors.teamB?.coach" class="text-red-500 text-xs mt-1 font-medium">{{ errors.teamB.coach }}</p>
              </div>
              <div>
                <button
                  v-if="!formData.teamB.showMembers"
                  type="button"
                  @click="formData.teamB.showMembers = true"
                  class="px-3 py-2 text-xs font-semibold bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all shadow-md hover:shadow-lg flex items-center gap-1.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  LISA TIIMILIIKMED
                </button>
              </div>
              
              <!-- Team B Members -->
              <div v-if="formData.teamB.showMembers" class="mt-3 p-4 bg-white rounded-lg border-2 border-red-200">
                <h4 class="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                  TIIMILIIKMED
                </h4>
                <div class="space-y-2">
                  <div v-for="(member, index) in formData.teamB.members" :key="index" class="flex gap-2 items-center p-2 bg-gray-50 rounded-lg border border-gray-200 hover:border-red-300 transition-colors">
                    <input
                      v-model="member.name"
                      type="text"
                      required
                      placeholder="Nimi"
                      class="flex-1 px-2.5 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      :class="errors.teamB?.members ? 'border-red-500 bg-white' : 'border-gray-200'"
                    />
                    <input
                      v-model="member.jerseyNumber"
                      type="text"
                      required
                      placeholder="Särgi nr"
                      class="w-24 px-2.5 py-2 text-sm border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      :class="errors.teamB?.members ? 'border-red-500 bg-white' : 'border-gray-200'"
                    />
                    <label class="flex items-center gap-1.5 px-2.5 py-2 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-300 transition-colors">
                      <input
                        v-model="member.inGame"
                        type="checkbox"
                        @change="updateInGameCount('teamB')"
                        :disabled="!canSelectPlayer('teamB', member.inGame)"
                        class="w-3.5 h-3.5 text-red-600 border-gray-300 rounded focus:ring-red-500"
                      />
                      <span class="text-xs font-medium text-gray-700">Mängus</span>
                    </label>
                    <button
                      type="button"
                      @click="removeTeamMember('teamB', index)"
                      class="px-2.5 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border-2 border-red-200 hover:border-red-300"
                      title="Eemalda mängija"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  @click="addTeamMember('teamB')"
                  :disabled="formData.teamB.members.length >= 12"
                  class="mt-3 px-3 py-2 text-xs font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none flex items-center gap-1.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  LISA MÄNGIJA
                </button>
                <p v-if="errors.teamB?.members" class="text-red-500 text-xs mt-2 font-medium">{{ errors.teamB.members }}</p>
              </div>
            </div>
          </div>
        </div>
      </form>

      <!-- Action Buttons - Outside form block, separate section -->
      <div class="mt-6 flex justify-between gap-3">
        <button
          type="button"
          @click="$router.push('/')"
          class="px-4 py-2 text-sm font-semibold bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all shadow-md hover:shadow-lg flex items-center gap-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"></path>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          TAGASI
        </button>
        <button
          type="button"
          @click="handleSubmit"
          class="px-5 py-2.5 text-sm font-bold bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-1.5 transform hover:scale-105"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="12" y1="18" x2="12" y2="12"></line>
            <line x1="9" y1="15" x2="15" y2="15"></line>
          </svg>
          LOO PROTOKOLL
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProtocolForm } from '~/composables/useProtocolForm'
import { saveProtocol } from '~/utils/protocolStorage'
import { saveProtocolToBackend } from '~/utils/apiClient'
import type { TeamKey } from '~/types/protocol'
import { canSelectInGamePlayer } from '~/utils/protocolValidation'

const router = useRouter()
const {
  protocolId,
  formData,
  errors,
  addReferee,
  removeReferee,
  canAddReferee,
  addTeamMember,
  removeTeamMember,
  getTeamInGameCount,
  validate,
  initializeProtocolNumber
} = useProtocolForm()

onMounted(async () => {
  await initializeProtocolNumber()
})

function validateUniqueJerseyNumbers(teamMembers: { jerseyNumber: string }[]): string | null {
  const seen = new Set<string>()
  for (const member of teamMembers) {
    const num = member.jerseyNumber.trim()

    if (parseInt(num, 10) < 0) {
      return `Särginumber ei tohi olla negatiivne`
    }

    if (seen.has(num)) {
      return `Tiimis on korduv särginumber`
    }

    seen.add(num)
  }
  return null
}

async function handleSubmit(): Promise<void> {
  const isValid = validate()

  // lisa särginumbrite unikaalsuse kontroll
  const teamAError = validateUniqueJerseyNumbers(formData.teamA.members)
  if (teamAError) {
    errors.teamA = { ...(errors.teamA || {}), members: teamAError }
  }
  const teamBError = validateUniqueJerseyNumbers(formData.teamB.members)
  if (teamBError) {
    errors.teamB = { ...(errors.teamB || {}), members: teamBError }
  }

  if (!isValid || teamAError || teamBError) {
    const errorMessages: string[] = []

    if (errors.date) errorMessages.push(`• ${errors.date}`)
    if (errors.competition) errorMessages.push(`• ${errors.competition}`)
    if (errors.time) errorMessages.push(`• ${errors.time}`)
    if (errors.headReferee) errorMessages.push(`• ${errors.headReferee}`)
    if (errors.venue) errorMessages.push(`• ${errors.venue}`)
    if (errors.referees) errorMessages.push(`• ${errors.referees}`)
    if (errors.teamA?.name) errorMessages.push(`• ${errors.teamA.name}`)
    if (errors.teamA?.coach) errorMessages.push(`• ${errors.teamA.coach}`)
    if (errors.teamA?.members) errorMessages.push(`• ${errors.teamA.members}`)
    if (errors.teamB?.name) errorMessages.push(`• ${errors.teamB.name}`)
    if (errors.teamB?.coach) errorMessages.push(`• ${errors.teamB.coach}`)
    if (errors.teamB?.members) errorMessages.push(`• ${errors.teamB.members}`)

    const errorMessage = errorMessages.length > 0
      ? `Palun paranda järgmised vead:\n\n${errorMessages.join('\n')}`
      : 'Palun täida kõik kohustuslikud väljad'

    alert(errorMessage)
    return
  }

  const protocolData = {
    id: protocolId.value,
    ...formData,
    createdAt: new Date().toISOString()
  }

  try {
    const backendResponse = await saveProtocolToBackend(protocolData)

    if (backendResponse && backendResponse.id) {
      protocolData.id = backendResponse.id
    } else {
      throw new Error('Backend ei tagastanud protokolli ID-d')
    }

    saveProtocol(protocolData)
    router.push('/game')
  } catch (error) {
    console.error('Failed to save protocol to backend:', error)
    const errorMessage = error instanceof Error ? error.message : 'Tundmatu viga'
    alert(`Protokolli salvestamine andmebaasi ebaõnnestus: ${errorMessage}\n\nPalun kontrolli, kas backend töötab ja proovi uuesti.`)
  }
}

function updateInGameCount(teamKey: TeamKey): void {
  // vajadusel lisa loogika, nt piirata korraga mängus olevate mängijate arvu
}

function canSelectPlayer(teamKey: TeamKey, memberInGame: boolean): boolean {
  const currentCount = getTeamInGameCount(teamKey)
  return memberInGame || canSelectInGamePlayer(currentCount)
}
</script>
