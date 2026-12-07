<script setup>
import { ref, reactive } from 'vue'
import { withBase } from 'vitepress'

const selectedId = ref('ds')
const imgError = reactive({})

const nodes = {
  ds: {
    id: 'ds',
    label: 'Driver Station',
    x: 20,
    y: 45,
    w: 130,
    h: 48,
    definition: 'The laptop and joysticks/controllers used by drivers and operators. It sends control inputs to the robot and displays live status, battery voltage, and telemetry.'
  },
  radio: {
    id: 'radio',
    label: 'Robot Radio',
    x: 190,
    y: 45,
    w: 120,
    h: 48,
    definition: 'The onboard wireless bridge that connects the robot to the Driver Station (or field network) so commands and telemetry can travel wirelessly.'
  },
  sc: {
    id: 'sc',
    label: '2027 SystemCore',
    x: 350,
    y: 45,
    w: 145,
    h: 48,
    definition: 'The main robot controller that runs your robot software, reads sensors, executes subsystems/commands, and sends setpoints to motor controllers.'
  },
  canivore: {
    id: 'canivore',
    label: 'CTRE CANivore',
    x: 540,
    y: 20,
    w: 135,
    h: 48,
    definition: 'A dedicated high-speed CAN FD interface that isolates swerve drivetrain traffic from the rest of the robot for fast, deterministic control.'
  },
  talon: {
    id: 'talon',
    label: 'CTRE TalonFX Swerve',
    x: 720,
    y: 20,
    w: 155,
    h: 48,
    definition: 'Brushless motor controllers (and integrated motors) used for swerve drive and steer, turning electrical power and CAN FD commands into precise wheel motion.'
  },
  spark: {
    id: 'spark',
    label: 'REV SPARK Flex/MAX',
    x: 540,
    y: 125,
    w: 165,
    h: 48,
    definition: 'Motor controllers used for robot mechanisms (arms, intakes, shooters, elevators), receiving commands over CAN and reporting encoder/current feedback.'
  },
  motors: {
    id: 'motors',
    label: 'Motors (NEO)',
    x: 745,
    y: 125,
    w: 130,
    h: 48,
    definition: 'Brushless motors (such as the REV NEO) driven by the SPARK Flex/MAX controllers to power intakes, arms, shooters, and elevators.'
  },
  batt: {
    id: 'batt',
    label: '12V Battery',
    x: 190,
    y: 195,
    w: 120,
    h: 48,
    definition: 'The main 12-volt lead-acid battery that supplies all electrical energy for the robot’s motors, controllers, and electronics.'
  },
  pdh: {
    id: 'pdh',
    label: 'REV PDH',
    x: 350,
    y: 195,
    w: 145,
    h: 48,
    definition: 'The Power Distribution Hub that splits 12V battery power into protected channels for motor controllers and electronics while reporting voltage and current telemetry.'
  }
}

const edges = [
  'M 150 69 L 190 69',       // DS -> Radio
  'M 310 69 L 350 69',       // Radio -> SC
  'M 495 58 L 540 44',       // SC -> CANivore
  'M 675 44 L 720 44',       // CANivore -> Talon
  'M 495 82 L 540 149',      // SC -> Spark
  'M 310 219 L 350 219',     // Batt -> PDH
  'M 495 208 L 797 68',      // PDH -> Talon
  'M 495 219 L 540 149',     // PDH -> Spark
  'M 705 149 L 745 149'      // Spark -> Motors
]

function selectNode(id) {
  selectedId.value = id
}
</script>

<template>
  <div class="big-picture">
    <div class="bp-canvas-wrap">
      <svg viewBox="0 0 895 270" class="bp-svg" role="img" aria-label="Interactive Big Picture robot system diagram">
        <defs>
          <filter id="bp-3d-shadow" x="-10%" y="-10%" width="125%" height="135%">
            <feDropShadow dx="0" dy="4" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.22" />
          </filter>
        </defs>
        <g v-for="(d, i) in edges" :key="i">
          <path :d="d" class="bp-edge" />
        </g>

        <g
          v-for="node in Object.values(nodes)"
          :key="node.id"
          class="bp-node"
          :class="[`bp-node-${node.id}`, { selected: selectedId === node.id }]"
          @click="selectNode(node.id)"
        >
          <rect
            :x="node.x"
            :y="node.y + 4"
            :width="node.w"
            :height="node.h"
            rx="8"
            class="bp-node-depth"
          />
          <rect
            :x="node.x"
            :y="node.y"
            :width="node.w"
            :height="node.h"
            rx="8"
            filter="url(#bp-3d-shadow)"
            class="bp-node-rect"
          />
          <text
            :x="node.x + node.w / 2"
            :y="node.y + node.h / 2 + 5"
            text-anchor="middle"
            class="bp-node-label"
          >
            {{ node.label }}
          </text>
        </g>
      </svg>
    </div>

    <div class="bp-definition" v-if="selectedId">
      <img
        v-if="!imgError[selectedId]"
        :src="withBase(`/images/components/${selectedId}.png`)"
        :alt="nodes[selectedId].label"
        class="bp-def-img"
        @error="imgError[selectedId] = true"
      />
      <div class="bp-def-text">
        <strong>{{ nodes[selectedId].label }}:</strong> {{ nodes[selectedId].definition }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.big-picture {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 16px;
  margin: 20px 0;
}

.bp-canvas-wrap {
  width: 100%;
  overflow-x: auto;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 8px;
}

.bp-svg {
  width: 100%;
  min-width: 640px;
  height: auto;
  display: block;
}

.bp-edge {
  fill: none;
  stroke: var(--vp-c-text-3);
  stroke-width: 2;
}

.bp-node {
  cursor: pointer;
}

.bp-node-depth {
  fill: rgba(0, 0, 0, 0.18);
  pointer-events: none;
}

.bp-node-rect {
  fill: var(--vp-c-bg-soft);
  stroke: var(--vp-c-border);
  stroke-width: 1.75;
  transition: stroke 0.15s ease, fill 0.15s ease, transform 0.15s ease;
}

.bp-node-ds .bp-node-rect,
.bp-node-radio .bp-node-rect {
  fill: rgba(59, 130, 246, 0.14);
  stroke: #3b82f6;
}

.bp-node-sc .bp-node-rect {
  fill: rgba(139, 92, 246, 0.16);
  stroke: #8b5cf6;
}

.bp-node-pdh .bp-node-rect,
.bp-node-battery .bp-node-rect {
  fill: rgba(245, 158, 11, 0.16);
  stroke: #f59e0b;
}

.bp-node-mc .bp-node-rect,
.bp-node-motors .bp-node-rect,
.bp-node-sensors .bp-node-rect {
  fill: rgba(16, 185, 129, 0.14);
  stroke: #10b981;
}

.bp-node:hover .bp-node-rect {
  stroke: var(--vp-c-brand-1);
}

.bp-node.selected .bp-node-rect {
  stroke: var(--vp-c-brand-1);
  stroke-width: 2.75;
  fill: var(--vp-c-brand-soft);
}

.bp-node-label {
  fill: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
  pointer-events: none;
}

.bp-definition {
  margin-top: 12px;
  padding: 12px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
  display: flex;
  align-items: center;
  gap: 14px;
}

.bp-def-img {
  width: 110px;
  height: 82px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  flex-shrink: 0;
}

.bp-def-text {
  flex: 1;
}
</style>
