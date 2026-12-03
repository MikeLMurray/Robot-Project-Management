<script setup>
import { ref, computed } from 'vue'

const query = ref('')
const devices = [
  { id: 'CAN 1', bus: 'Native CAN', vendor: 'REV', device: 'Power Distribution Hub (PDH)', subsystem: 'Power', breaker: 'Main 120A' },
  { id: 'CAN 1-4', bus: 'CANivore', vendor: 'CTRE', device: 'TalonFX (Kraken X60) Drive Motors', subsystem: 'Drivetrain', breaker: 'PDH Ch 0-3 (40A)' },
  { id: 'CAN 5-8', bus: 'CANivore', vendor: 'CTRE', device: 'TalonFX Steer Motors', subsystem: 'Drivetrain', breaker: 'PDH Ch 4-7 (30A)' },
  { id: 'CAN 9-12', bus: 'CANivore', vendor: 'CTRE', device: 'CANcoder Absolute Encoders', subsystem: 'Drivetrain', breaker: 'VRM / MPM 12V' },
  { id: 'CAN 13', bus: 'CANivore', vendor: 'CTRE', device: 'Pigeon 2.0 IMU', subsystem: 'Drivetrain', breaker: 'VRM / MPM 12V' },
  { id: 'CAN 20-21', bus: 'Native CAN', vendor: 'REV', device: 'SPARK Flex (NEO Vortex) Elevator', subsystem: 'Elevator', breaker: 'PDH Ch 8-9 (40A)' },
  { id: 'CAN 30', bus: 'Native CAN', vendor: 'REV', device: 'SPARK MAX (NEO 1.1) Shooter/Intake', subsystem: 'Superstructure', breaker: 'PDH Ch 10 (40A)' }
]

const filtered = computed(() =>
  devices.filter(d =>
    Object.values(d).some(val => val.toLowerCase().includes(query.value.toLowerCase()))
  )
)
</script>

<template>
  <div style="margin: 16px 0;">
    <input v-model="query" placeholder="Filter by CAN ID, CTRE, REV, Drivetrain, Breaker..." style="width: 100%; padding: 8px; margin-bottom: 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px;" />
    <table>
      <thead>
        <tr>
          <th>ID / Port</th>
          <th>Bus</th>
          <th>Vendor</th>
          <th>Hardware</th>
          <th>Subsystem</th>
          <th>Power Feed</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in filtered" :key="item.id">
          <td><code>{{ item.id }}</code></td>
          <td>{{ item.bus }}</td>
          <td>{{ item.vendor }}</td>
          <td>{{ item.device }}</td>
          <td>{{ item.subsystem }}</td>
          <td>{{ item.breaker }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
