<script setup>
import { ref } from 'vue'

const selectedBus = ref('ctre')
const selectedNode = ref(null)

const buses = {
  ctre: {
    title: 'CTRE CANivore Bus (Drivetrain)',
    description: 'Dedicated high-speed CAN FD bus isolating 1 kHz Swerve odometry from mechanism traffic.',
    nodes: [
      { id: 'systemcore', name: 'SystemCore (USB-C)', role: 'Host Controller', detail: 'Connects to CANivore via USB. Runs Commands v3 drivetrain scheduler.' },
      { id: 'canivore', name: 'CTRE CANivore', role: 'USB-to-CAN FD Bridge', detail: 'Provides internal 120-ohm termination on the host end.' },
      { id: 'swerve', name: '4x Swerve Modules (8x TalonFX + 4x CANcoder)', role: 'Drive & Steer Actuators/Sensors', detail: 'CAN IDs 1-12. Daisy-chained; 40A breakers on REV PDH.' },
      { id: 'pigeon', name: 'Pigeon 2.0 IMU', role: 'Robot Heading (Yaw)', detail: 'CAN ID 13. Provides fused heading directly to CTRE Swerve Odometry.' },
      { id: 'term-ctre', name: '120-Ohm Terminal Resistor', role: 'Bus Termination', detail: 'Required at the far end of the daisy chain to prevent signal reflections.' }
    ]
  },
  rev: {
    title: 'SystemCore Native CAN Bus (Mechanisms & Power)',
    description: 'Standard 1 Mbps CAN 2.0 bus handling REV motor controllers and power telemetry.',
    nodes: [
      { id: 'sc-can', name: 'SystemCore CAN Port', role: 'Host Controller (120-Ohm Internal)', detail: 'Built-in 120-ohm termination at the controller.' },
      { id: 'elevator', name: 'SPARK Flex / MAX (Elevator & Arm)', role: 'Closed-Loop Mechanisms', detail: 'CAN IDs 20-25. Runs onboard PID + feedforward using NEO / NEO Vortex encoders.' },
      { id: 'intake', name: 'SPARK MAX (Intake & Shooter)', role: 'Velocity / Roller Control', detail: 'CAN IDs 30-35. Connects limit switches directly to SPARK MAX data port.' },
      { id: 'pdh', name: 'REV Power Distribution Hub (PDH)', role: 'Power & Telemetry (120-Ohm Switchable)', detail: 'CAN ID 1. Keep internal 120-ohm termination switch ON when PDH is at the end of the chain.' }
    ]
  }
}
</script>

<template>
  <div style="border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 16px; margin: 16px 0; background: var(--vp-c-bg-soft);">
    <div style="display: flex; gap: 8px; margin-bottom: 12px;">
      <button @click="selectedBus = 'ctre'; selectedNode = null" :style="{ fontWeight: selectedBus === 'ctre' ? 'bold' : 'normal', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--vp-c-brand-1)' }">
        CTRE CANivore (Drive)
      </button>
      <button @click="selectedBus = 'rev'; selectedNode = null" :style="{ fontWeight: selectedBus === 'rev' ? 'bold' : 'normal', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--vp-c-brand-1)' }">
        REV Native CAN (Mechanisms)
      </button>
    </div>

    <h4>{{ buses[selectedBus].title }}</h4>
    <p style="font-size: 0.9em; color: var(--vp-c-text-2);">{{ buses[selectedBus].description }}</p>

    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 16px 0;">
      <template v-for="(node, idx) in buses[selectedBus].nodes" :key="node.id">
        <button @click="selectedNode = node" style="padding: 8px 12px; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); cursor: pointer;">
          <strong>{{ node.name }}</strong><br />
          <small>{{ node.role }}</small>
        </button>
        <span v-if="idx < buses[selectedBus].nodes.length - 1">-&gt;</span>
      </template>
    </div>

    <div v-if="selectedNode" style="padding: 12px; border-left: 4px solid var(--vp-c-brand-1); background: var(--vp-c-bg);">
      <strong>{{ selectedNode.name }}:</strong> {{ selectedNode.detail }}
    </div>
    <div v-else style="font-size: 0.85em; color: var(--vp-c-text-2);">
      Click any node in the chain to inspect its CAN ID, termination role, and hardware interface.
    </div>
  </div>
</template>
