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
  joystick: {
    id: 'joystick',
    label: 'Joystick / Controller',
    x: 20,
    y: 125,
    w: 130,
    h: 48,
    definition: 'USB gamepads or flight sticks plugged into the Driver Station laptop that turn driver hand movements into drive and mechanism commands.'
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
  talon: {
    id: 'talon',
    label: 'CTRE TalonFX Swerve',
    x: 540,
    y: 20,
    w: 165,
    h: 48,
    definition: 'Brushless motor controllers (and integrated motors) used for swerve drive and steer, turning electrical power and CAN FD commands into precise wheel motion.'
  },
  kraken: {
    id: 'kraken',
    label: 'Motors (Kraken)',
    x: 745,
    y: 20,
    w: 130,
    h: 48,
    definition: 'High-power brushless Kraken X60 motors integrated with TalonFX controllers to drive and steer the swerve modules.'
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
  'M 85 125 L 85 93',        // Joystick -> DS
  'M 150 69 L 190 69',       // DS -> Radio
  'M 310 69 L 350 69',       // Radio -> SC
  'M 495 58 L 540 44',       // SC -> Talon
  'M 705 44 L 745 44',       // Talon -> Kraken
  'M 495 82 L 540 149',      // SC -> Spark
  'M 310 219 L 350 219',     // Batt -> PDH
  'M 495 208 L 622 68',      // PDH -> Talon
  'M 495 219 L 540 149',     // PDH -> Spark
  'M 705 149 L 745 149'      // Spark -> Motors
]

function selectNode(id) {
  imgError[id] = false
  selectedId.value = id
}
</script>

<template>
  <div class="big-picture">
    <div class="bp-canvas-wrap">
      <svg viewBox="0 0 885 270" class="bp-svg" role="img" aria-label="Interactive Big Picture robot system diagram">
        <defs>
          <filter id="bp-3d-shadow" x="-15%" y="-15%" width="135%" height="145%">
            <feDropShadow dx="0" dy="6" stdDeviation="3.5" flood-color="#000000" flood-opacity="0.32" />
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
  border: 1.5px solid var(--vp-c-brand-1);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  padding: 20px;
  margin: 24px 0;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
}

.bp-canvas-wrap {
  width: 100%;
  overflow-x: auto;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 14px;
}

.bp-svg {
  width: 100%;
  height: auto;
  display: block;
}

.bp-edge {
  fill: none;
  stroke: var(--vp-c-text-2);
  stroke-width: 2.5;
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
.bp-node-joystick .bp-node-rect,
.bp-node-radio .bp-node-rect {
  fill: #eff6ff;
  stroke: #3b82f6;
}

.bp-node-sc .bp-node-rect {
  fill: #f5f3ff;
  stroke: #8b5cf6;
}

.bp-node-pdh .bp-node-rect,
.bp-node-battery .bp-node-rect {
  fill: #fffbeb;
  stroke: #f59e0b;
}

.bp-node-mc .bp-node-rect,
.bp-node-motors .bp-node-rect,
.bp-node-kraken .bp-node-rect,
.bp-node-sensors .bp-node-rect {
  fill: #ecfdf5;
  stroke: #10b981;
}

:global(.dark) .bp-node-ds .bp-node-rect,
:global(.dark) .bp-node-joystick .bp-node-rect,
:global(.dark) .bp-node-radio .bp-node-rect {
  fill: #172554;
}

:global(.dark) .bp-node-sc .bp-node-rect {
  fill: #2e1065;
}

:global(.dark) .bp-node-pdh .bp-node-rect,
:global(.dark) .bp-node-battery .bp-node-rect {
  fill: #451a03;
}

:global(.dark) .bp-node-mc .bp-node-rect,
:global(.dark) .bp-node-motors .bp-node-rect,
:global(.dark) .bp-node-kraken .bp-node-rect,
:global(.dark) .bp-node-sensors .bp-node-rect {
  fill: #064e3b;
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
  font-size: 13px;
  font-weight: 700;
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
