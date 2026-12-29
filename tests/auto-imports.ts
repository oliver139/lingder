// Standalone tests supply only the Vue/Pinia/VueUse auto-import boundary.
// Nuxt runtime and plugins remain intentionally absent.
import { useEventListener, useIntervalFn, useTimeoutFn } from '@vueuse/core'
import { defineStore } from 'pinia'
import { vi } from 'vitest'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'

for (const [name, value] of Object.entries({
  defineStore,
  ref,
  shallowRef,
  computed,
  watch,
  onBeforeUnmount,
  onMounted,
  nextTick,
  useTemplateRef,
  useEventListener,
  useIntervalFn,
  useTimeoutFn,
})) {
  vi.stubGlobal(name, value)
}
