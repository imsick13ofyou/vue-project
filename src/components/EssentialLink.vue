<template>
  <q-item
    :to="to"
    exact
    exact-active-class="lesson-nav-active"
    class="lesson-nav-link"
    :class="{ 'lesson-nav-active': activeOn && $route.name === activeOn }"
    :aria-current="
      $route.path === to ? 'page' : activeOn && $route.name === activeOn ? 'location' : undefined
    "
  >
    <q-item-section avatar>
      <q-icon :name="icon" />
    </q-item-section>
    <q-item-section>
      <q-item-label>{{ label }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  icon: { type: String, required: true },
  to: { type: String, required: true },
  activeOn: { type: String, default: '' },
})
</script>
