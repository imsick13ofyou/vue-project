<template>
  <q-item
    :to="to"
    exact
    exact-active-class="lesson-nav-active"
    class="lesson-nav-link"
    :aria-current="$route.path === to ? 'page' : undefined"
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
})
</script>
