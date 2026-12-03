<script setup>
import { ref, computed } from 'vue'

const questions = [
  {
    id: 'q1',
    prompt: '1. In our REV mechanism setup, which motor and controller combination powers the 2-motor Flywheel Shooter?',
    options: [
      'Two NEO 1.1 motors on a single CTRE CANivore',
      'Two NEO Vortex motors paired with REV SPARK Flex controllers',
      'One NEO 1.1 motor and one limit switch on a REV PDH',
      'Two TalonFX motors wired to a SPARK MAX'
    ],
    correctIndex: 1,
    explanation: 'The Flywheel Shooter uses two NEO Vortex brushless motors, each driven by a REV SPARK Flex controller for high-RPM, high-power shooting.'
  },
  {
    id: 'q2',
    prompt: '2. Why is the Acquisition limit switch wired directly into the NEO 1.1’s SPARK MAX controller?',
    options: [
      'To supply 12V battery power to the SystemCore',
      'To let the SPARK MAX immediately detect end-of-travel or game-piece contact and stop the motor',
      'To convert CAN into CAN FD for the swerve drivetrain',
      'To measure the flywheel’s RPM'
    ],
    correctIndex: 1,
    explanation: 'Wiring a limit switch into the SPARK MAX data port lets the controller react immediately to physical stops or game-piece detection.'
  },
  {
    id: 'q3',
    prompt: '3. When two NEO Vortex motors drive the same Flywheel Shooter, how are their SPARK Flex controllers typically coordinated?',
    options: [
      'One SPARK Flex acts as the Leader and the second acts as a Follower mirroring its output',
      'Both controllers are unplugged from CAN and run off the 120A breaker',
      'One motor spins forward while the other acts as a limit switch',
      'They connect through the CTRE CANcoder'
    ],
    correctIndex: 0,
    explanation: 'In a leader-follower setup, the SystemCore commands the Leader SPARK Flex, and the Follower SPARK Flex mirrors its output so both motors share the load.'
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
  <div class="rev-quiz">
    <div v-for="q in questions" :key="q.id" class="rq-question">
      <p class="rq-prompt">{{ q.prompt }}</p>
      <div class="rq-options">
        <button
          v-for="(opt, idx) in q.options"
          :key="idx"
          type="button"
          class="rq-option"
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
      <p v-if="submitted" class="rq-explanation">
        {{ q.explanation }}
      </p>
    </div>

    <div class="rq-actions">
      <button
        v-if="!submitted"
        type="button"
        class="rq-btn primary"
        :disabled="!allAnswered"
        @click="submitQuiz"
      >
        Check Answers
      </button>
      <template v-else>
        <span class="rq-score">Score: {{ score }} / {{ questions.length }}</span>
        <button type="button" class="rq-btn" @click="resetQuiz">
          Try Again
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.rev-quiz {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 16px;
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rq-question {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rq-prompt {
  margin: 0;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.rq-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rq-option {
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

.rq-option.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.rq-option.correct {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.12);
}

.rq-option.incorrect {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.12);
}

.rq-explanation {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.rq-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.rq-btn {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-weight: 600;
  cursor: pointer;
}

.rq-btn.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
}

.rq-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.rq-score {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
</style>
