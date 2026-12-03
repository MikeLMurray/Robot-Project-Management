<script setup>
import { ref } from 'vue'
const props = defineProps({ questions: Array })
const answers = ref({})
const submitted = ref(false)
</script>

<template>
  <div style="border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 16px; margin-top: 24px;">
    <h3>System Check</h3>
    <div v-for="(q, qIdx) in questions" :key="qIdx" style="margin-bottom: 16px;">
      <p><strong>{{ qIdx + 1 }}. {{ q.prompt }}</strong></p>
      <div v-for="(opt, oIdx) in q.options" :key="oIdx">
        <label style="cursor: pointer;">
          <input type="radio" :name="'q' + qIdx" :value="oIdx" v-model="answers[qIdx]" />
          {{ opt }}
        </label>
      </div>
      <p v-if="submitted" :style="{ color: answers[qIdx] === q.answer ? 'green' : 'crimson', fontSize: '0.9em', marginTop: '4px' }">
        {{ answers[qIdx] === q.answer ? 'Correct: ' : 'Review: ' }}{{ q.explanation }}
      </p>
    </div>
    <button @click="submitted = true" style="padding: 8px 16px; border-radius: 6px; background: var(--vp-c-brand-1); color: white; border: none; cursor: pointer;">
      Check Answers
    </button>
  </div>
</template>
