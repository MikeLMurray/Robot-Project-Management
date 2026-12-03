<script setup>
import { ref, computed } from 'vue'

const activeFlow = ref('power')
const selectedNode = ref(null)

const flows = [
  {
    id: 'power',
    label: '12V Power',
    color: '#ef4444',
    summary: 'Follows electrical energy from the battery through protection and distribution to every powered device.'
  },
  {
    id: 'command',
    label: 'Software Commands',
    color: '#3b82f6',
    summary: 'Follows operator inputs and robot code setpoints down to the motor controllers.'
  },
  {
    id: 'feedback',
    label: 'Sensor Feedback',
    color: '#10b981',
    summary: 'Follows encoder, current, and status telemetry back up to robot code and the Driver Station.'
  }
]

const nodes = {
  ds: { id: 'ds', label: 'Driver Station', x: 30, y: 120, w: 120, h: 48, role: 'Sends operator controller inputs and displays robot telemetry.' },
  radio: { id: 'radio', label: 'Robot Radio', x: 190, y: 120, w: 115, h: 48, role: 'Bridges wireless communication between the Driver Station and SystemCore.' },
  sc: { id: 'sc', label: '2027 SystemCore', x: 350, y: 120, w: 135, h: 48, role: 'Runs robot software, processes feedback, and outputs control commands.' },
  canivore: { id: 'canivore', label: 'CTRE CANivore', x: 530, y: 45, w: 130, h: 48, role: 'Dedicated high-speed CAN FD bus interface for swerve drivetrain devices.' },
  talon: { id: 'talon', label: 'TalonFX + CANcoders', x: 700, y: 45, w: 150, h: 48, role: 'Drives swerve modules and reports rotor/steering position feedback.' },
  spark: { id: 'spark', label: 'REV SPARK Flex/MAX', x: 530, y: 195, w: 150, h: 48, role: 'Controls mechanism motors and reports motor/encoder telemetry.' },
  batt: { id: 'batt', label: '12V Battery', x: 30, y: 295, w: 115, h: 48, role: 'Main electrical energy source for the entire robot.' },
  breaker: { id: 'breaker', label: '120A Breaker', x: 190, y: 295, w: 115, h: 48, role: 'Master overcurrent protection and main power shutoff.' },
  pdh: { id: 'pdh', label: 'REV PDH', x: 350, y: 295, w: 135, h: 48, role: 'Distributes 12V power to protected channels and reports power telemetry.' }
}

const edges = [
  // Power
  { id: 'batt-breaker', from: 'batt', to: 'breaker', flows: ['power'], d: 'M 145 319 L 190 319' },
  { id: 'breaker-pdh', from: 'breaker', to: 'pdh', flows: ['power'], d: 'M 305 319 L 350 319' },
  { id: 'pdh-sc', from: 'pdh', to: 'sc', flows: ['power', 'feedback'], d: 'M 417 295 L 417 168' },
  { id: 'pdh-radio', from: 'pdh', to: 'radio', flows: ['power'], d: 'M 365 295 L 247 168' },
  { id: 'pdh-canivore', from: 'pdh', to: 'canivore', flows: ['power'], d: 'M 465 295 L 595 93' },
  { id: 'pdh-spark', from: 'pdh', to: 'spark', flows: ['power'], d: 'M 485 319 L 605 243' },
  { id: 'pdh-talon', from: 'pdh', to: 'talon', flows: ['power'], d: 'M 485 305 L 775 93' },

  // Command & Feedback
  { id: 'ds-radio', from: 'ds', to: 'radio', flows: ['command', 'feedback'], d: 'M 150 144 L 190 144' },
  { id: 'radio-sc', from: 'radio', to: 'sc', flows: ['command', 'feedback'], d: 'M 305 144 L 350 144' },
  { id: 'sc-canivore', from: 'sc', to: 'canivore', flows: ['command', 'feedback'], d: 'M 485 132 L 530 69' },
  { id: 'canivore-talon', from: 'canivore', to: 'talon', flows: ['command', 'feedback'], d: 'M 660 69 L 700 69' },
  { id: 'sc-spark', from: 'sc', to: 'spark', flows: ['command', 'feedback'], d: 'M 485 156 L 530 219' }
]

const currentFlow = computed(() => flows.find((f) => f.id === activeFlow.value))

function isEdgeActive(edge) {
  return edge.flows.includes(activeFlow.value)
}

function isNodeActive(nodeId) {
  return edges.some((e) => isEdgeActive(e) && (e.from === nodeId || e.to === nodeId))
}

function selectNode(node) {
  selectedNode.value = selectedNode.value?.id === node.id ? null : node
}
</script>

<template>
  <div class="flow-explorer">
    <div class="fe-header">
      <div class="fe-tabs" role="tablist" aria-label="System flow modes">
        <button
          v-for="flow in flows"
          :key="flow.id"
          type="button"
          role="tab"
          :aria-selected="activeFlow === flow.id"
          class="fe-tab"
          :class="{ active: activeFlow === flow.id }"
          :style="activeFlow === flow.id ? { borderColor: flow.color, color: flow.color } : {}"
          @click="activeFlow = flow.id"
        >
          <span class="fe-dot" :style="{ backgroundColor: flow.color }"></span>
          {{ flow.label }}
        </button>
      </div>
      <p class="fe-summary">{{ currentFlow.summary }}</p>
    </div>

    <div class="fe-canvas-wrap">
      <svg viewBox="0 0 880 370" class="fe-svg" role="img" aria-label="Interactive robot system flow diagram">
        <!-- Edges -->
        <g v-for="edge in edges" :key="edge.id">
          <path
            :d="edge.d"
            class="fe-edge"
            :class="{ active: isEdgeActive(edge) }"
            :style="isEdgeActive(edge) ? { stroke: currentFlow.color } : {}"
          />
        </g>

        <!-- Nodes -->
        <g
          v-for="node in Object.values(nodes)"
          :key="node.id"
          class="fe-node"
          :class="{
            active: isNodeActive(node.id),
            selected: selectedNode?.id === node.id
          }"
          @click="selectNode(node)"
        >
          <rect
            :x="node.x"
            :y="node.y"
            :width="node.w"
            :height="node.h"
            rx="8"
            class="fe-node-rect"
            :style="selectedNode?.id === node.id ? { stroke: currentFlow.color, strokeWidth: 2.5 } : {}"
          />
          <text
            :x="node.x + node.w / 2"
            :y="node.y + node.h / 2 + 4"
            text-anchor="middle"
            class="fe-node-label"
          >
            {{ node.label }}
          </text>
        </g>
      </svg>
    </div>

    <div class="fe-inspector">
      <template v-if="selectedNode">
        <strong>{{ selectedNode.label }}:</strong> {{ selectedNode.role }}
      </template>
      <template v-else>
        Click any component in the diagram to inspect its role in the system.
      </template>
    </div>
  </div>
</template>

<style scoped>
.flow-explorer {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 16px;
  margin: 20px 0;
}

.fe-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

.fe-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fe-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.fe-tab.active {
  background: var(--vp-c-bg);
  font-weight: 600;
}

.fe-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.fe-summary {
  margin: 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.fe-canvas-wrap {
  width: 100%;
  overflow-x: auto;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 8px;
}

.fe-svg {
  width: 100%;
  min-width: 640px;
  height: auto;
  display: block;
}

.fe-edge {
  fill: none;
  stroke: var(--vp-c-divider);
  stroke-width: 2;
  opacity: 0.35;
  transition: opacity 0.2s ease, stroke 0.2s ease;
}

.fe-edge.active {
  opacity: 1;
  stroke-width: 3;
  stroke-dasharray: 8 5;
  animation: fe-dash 1.2s linear infinite;
}

@keyframes fe-dash {
  to {
    stroke-dashoffset: -26;
  }
}

.fe-node {
  cursor: pointer;
  opacity: 0.45;
  transition: opacity 0.2s ease;
}

.fe-node.active,
.fe-node.selected {
  opacity: 1;
}

.fe-node-rect {
  fill: var(--vp-c-bg-soft);
  stroke: var(--vp-c-border);
  stroke-width: 1.5;
}

.fe-node-label {
  fill: var(--vp-c-text-1);
  font-size: 12px;
  font-weight: 600;
  pointer-events: none;
}

.fe-inspector {
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
}
</style>
