<script setup>
import { ref, computed } from 'vue'

const questions = [
  {
    id: 'q1',
    prompt: '1. Why does a CTRE swerve drivetrain use a CANivore instead of the SystemCore’s standard CAN bus?',
    options: [
      'To supply 12V power directly to the TalonFX motors',
      'To provide a dedicated, high-speed CAN FD bus for deterministic swerve control and odometry',
      'Because CANcoders cannot connect to a CAN bus without a REV PDH',
      'To replace the Pigeon 2 IMU'
    ],
    correctIndex: 1,
    explanation: 'The CANivore runs a dedicated CAN FD bus, keeping high-frequency swerve commands and sensor updates fast and isolated from other robot traffic.'
  },
  {
    id: 'q2',
    prompt: '2. What is the main reason each swerve module needs an external CANcoder in addition to the TalonFX’s built-in rotor encoder?',
    options: [
      'The TalonFX has no built-in encoder at all',
      'The CANcoder measures battery voltage for the PDH',
      'The CANcoder is an absolute encoder that knows the wheel’s exact steering angle at power-on',
      'The CANcoder powers the steer motor'
    ],
    correctIndex: 2,
    explanation: 'A TalonFX’s integrated encoder is relative to where it booted, whereas the CANcoder is an absolute magnetic encoder that always knows the wheel’s true angle.'
  },
  {
    id: 'q3',
    prompt: '3. In a CTRE swerve module, what does the Drive TalonFX’s integrated encoder primarily measure?',
    options: [
      'Wheel speed and distance traveled for velocity control and odometry',
      'The robot’s wireless signal strength',
      'The absolute angle of the steering gear at boot',
      'The temperature of the 120A main breaker'
    ],
    correctIndex: 0,
    explanation: 'The Drive TalonFX uses its integrated rotor encoder to control wheel speed and report how far the wheel has rolled for odometry.'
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
  <div class="ctre-quiz">
    <div v-for="q in questions" :key="q.id" class="cq-question">
      <p class="cq-prompt">{{ q.prompt }}</p>
      <div class="cq-options">
        <button
          v-for="(opt, idx) in q.options"
          :key="idx"
          type="button"
          class="cq-option"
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
      <p v-if="submitted" class="cq-explanation">
        {{ q.explanation }}
      </p>
    </div>

    <div class="cq-actions">
      <button
        v-if="!submitted"
        type="button"
        class="cq-btn primary"
        :disabled="!allAnswered"
        @click="submitQuiz"
      >
        Check Answers
      </button>
      <template v-else>
        <span class="cq-score">Score: {{ score }} / {{ questions.length }}</span>
        <button type="button" class="cq-btn" @click="resetQuiz">
          Try Again
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.ctre-quiz {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 16px;
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cq-question {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cq-prompt {
  margin: 0;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cq-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cq-option {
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

.cq-option.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.cq-option.correct {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.12);
}

.cq-option.incorrect {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.12);
}

.cq-explanation {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cq-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cq-btn {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-weight: 600;
  cursor: pointer;
}

.cq-btn.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
}

.cq-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.cq-score {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
</style>
