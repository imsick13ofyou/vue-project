import { ref, watch } from "vue";

export function useLocalStorage(key, initialValue, isValid = () => true) {
  const state = ref(initialValue);
  const storageError = ref(false);

  try {
    const stored = localStorage.getItem(key);
    if (stored !== null) {
      const restored = JSON.parse(stored);
      if (isValid(restored)) state.value = restored;
      else storageError.value = true;
    }
  } catch {
    storageError.value = true;
  }

  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        storageError.value = false;
      } catch {
        storageError.value = true;
      }
    },
    { deep: true },
  );

  return { state, storageError };
}
