<template>
  <div class="row items-center student-actions">
    <q-btn
      flat
      no-caps
      color="primary"
      class="lesson-button"
      label="Подробнее"
      :aria-label="`Подробнее: ${student.name}`"
      :to="{ name: 'student', params: { id: student.id } }"
    />
    <q-btn
      flat
      round
      icon="grade"
      class="row-action"
      color="primary"
      title="Изменить оценку"
      :aria-label="`Изменить оценку: ${student.name}`"
      :disable="saving"
      @click="$emit('grade', student)"
    />
    <q-btn
      flat
      round
      icon="edit"
      class="row-action"
      color="primary"
      title="Редактировать"
      :aria-label="`Редактировать: ${student.name}`"
      :disable="saving"
      @click="$emit('edit', student)"
    />
    <q-btn
      flat
      round
      icon="delete_outline"
      class="row-action"
      color="negative"
      title="Удалить"
      :aria-label="`Удалить: ${student.name}`"
      :disable="saving"
      @click="$emit('remove', student)"
    />
  </div>
</template>

<script setup>
defineProps({
  student: { type: Object, required: true },
  saving: Boolean,
})
defineEmits(['grade', 'edit', 'remove'])
</script>

<style scoped>
.row-action {
  min-width: 44px;
  min-height: 44px;
}
</style>
