<script setup>
import { ref } from "vue";

const props = defineProps({
  label: String,
  step: { type: Number, default: 1 },
});
const emit = defineEmits(["change"]);
const count = ref(0);

function increment() {
  count.value += props.step;
  emit("change", count.value);
}
</script>

<template>
  <button type="button" class="counter-button" @click="increment">
    <span>{{ label }} +{{ step }}</span>
    <span class="counter-value"
      ><span class="visually-hidden">Сейчас:</span> {{ count }}</span
    >
  </button>
</template>

<style scoped>
.counter-button {
  justify-content: space-between;
}
.counter-value {
  min-width: 2ch;
  text-align: end;
  font-variant-numeric: tabular-nums;
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
