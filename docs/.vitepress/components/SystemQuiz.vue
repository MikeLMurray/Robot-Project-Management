<script setup>
import { ref, computed } from 'vue'

const questions = [
  {
    id: 'q1',
    prompt: '1. Which component distributes 12V electrical power to motor controllers and sends voltage/current telemetry back to the SystemCore?',
    options: [
      'CTRE CANivore',
      'REV Power Distribution Hub (PDH)',
      'Robot Radio',
      '120A Main Breaker'
    ],
    correctIndex: 1,
    explanation: 'The REV PDH splits the 12V feed from the main breaker into protected channels for devices and reports power telemetry over CAN.'
  },
  {
    id: 'q2',
    prompt: '2. Why are the CTRE TalonFX swerve motors and CANcoders placed on a dedicated CTRE CANivore bus?',
    options: [
      'Because TalonFX motors cannot receive 12V power from the PDH without a CANivore',
      'To replace the Robot Radio for wireless communication',
      'To isolate high-rate swerve traffic on a fast, deterministic CAN FD bus',
      'Because REV SPARK controllers require a CANivore to run'
    ],
    correctIndex: 2,
    explanation: 'Isolating swerve drivetrain devices on the CANivore keeps odometry and control loops fast and deterministic without competing with other CAN traffic.'
  },
  {
    id: 'q3',
    prompt: '3. When a driver moves a joystick, what is the correct path for that command to reach a swerve TalonFX?',
    options: [
      'Driver Station → REV PDH → CTRE CANivore → TalonFX',
      'Driver Station → Robot Radio → 2027 SystemCore → CTRE CANivore → TalonFX',
      'Driver Station → 120A Breaker → 2027 SystemCore → TalonFX',
      'Driver Station → Robot Radio → REV PDH → TalonFX'
    ],
    correctIndex: 1,
    explanation: 'Operator inputs travel wirelessly from the Driver Station to the Robot Radio, into the 2027 SystemCore, and out over the CANivore CAN FD bus to the TalonFX.'
  }
]

const answers = ref({})
const submitted = ref(false)

const score = computed(() =>
  questions.reduce((total, q) => total + (answers.value[q.id] === q.correctIndex ? 1 : 0), 0)
)

const allAnswered = computed(() =>
  questions.every((q) => answers.value[q.id] !== undefined)
)

function selectOption(qId, idx) {
  if (submitted.value) return
  answers.value[qId] = idx
}

function submitQuiz() {
  if (!allAnswered.value) return
  submitted.value = true
}

function resetQuiz() {
  answers.value = {}
  submitted.value = false
}
</script>

<template>
  <div class="system-quiz">
    <div v-for="q in questions" :key="q.id" class="sq-question">
      <p class="sq-prompt">{{ q.prompt }}</p>
      <div class="sq-options">
        <button
          v-for="(opt, idx) in q.options"
          :key="idx"
          type="button"
          class="sq-option"
          :class="{
            selected: answers[q.id] === idx,
            correct: submitted && idx === q.correctIndex,
            incorrect: submitted && answers[q.id] === idx && idx !== q.correctIndex
          }"
          @click="selectOption(q.id, idx)"
        >
          {{ opt }}
        </button>
      </div>
      <p v-if="submitted" class="sq-explanation">
        {{ q.explanation }}
      </p>
    </div>

    <div class="sq-actions">
      <button
        v-if="!submitted"
        type="button"
        class="sq-btn primary"
        :disabled="!allAnswered"
        @click="submitQuiz"
      >
        Check Answers
      </button>
      <template v-else>
        <span class="sq-score">Score: {{ score }} / {{ questions.length }}</span>
        <button type="button" class="sq-btn" @click="resetQuiz">
          Try Again
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.system-quiz {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 16px;
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sq-question {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sq-prompt {
  margin: 0;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.sq-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sq-option {
  text-align: left;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.92rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.sq-option.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.sq-option.correct {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.12);
}

.sq-option.incorrect {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.12);
}

.sq-explanation {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.sq-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sq-btn {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-weight: 600;
  cursor: pointer;
}

.sq-btn.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
}

.sq-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.sq-score {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
</style>
