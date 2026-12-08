# 1.4 System-Level Troubleshooting

When a robot—or a single mechanism—won't move, don't guess. Follow the **end-to-end signal and power chain** from the battery and Driver Station down to the motor.

```mermaid
flowchart TD
  Start["Mechanism Won't Move"] --> Pwr{"1. Power & Breaker OK?\n(Battery >= 12V, PDH lit)"}
  Pwr -->|No| FixPwr["Check main breaker,\nPDH breaker, & battery"]
  Pwr -->|Yes| DS{"2. DS Connected & Enabled?\n(Comms, Robot Code, Joysticks green)"}
  DS -->|No| FixDS["Check radio, Ethernet,\njoysticks, or E-Stop"]
  DS -->|Yes| CAN{"3. Device Visible on CAN?\n(Phoenix Tuner / REV Client)"}
  CAN -->|No| FixCAN["Check CAN wiring, IDs,\n& 120-Ohm termination"]
  CAN -->|Yes| Code["4. Check Code & Mode\n(Command scheduled? Limit switch tripped?)"]
```

## The 4-Step Pit Checklist

1. **Power First (Battery → Main Breaker → PDH)**
   - Is the battery charged (at least **12.0V** resting) and plugged in securely?
   - Is the **120A main breaker** closed?
   - Does the <TermTip term="PDH" tip="Power Distribution Hub: splits 12V battery power into protected channels and reports voltage/current telemetry." /> have power, and is the specific channel's breaker/fuse for that motor intact?

2. **Comms & Enable State (Driver Station → Radio → roboRIO / SystemCore)**
   - In the Driver Station, are **Communications**, **Robot Code**, and **Joysticks** all green?
   - Is the robot actually **Enabled** (and not **E-Stopped**)?
   - Are the joysticks plugged into the expected <TermTip term="USB" tip="Universal Serial Bus: the standard wired connection used to plug joysticks and controllers into the Driver Station laptop." />/port order?

3. **CAN Bus & Device Health (Tuner / REV Hardware Client)**
   - Open **Phoenix Tuner X** (CTRE) or **REV Hardware Client** (REV).
   - Can you see the motor controller or sensor? If it's missing or blinking red, check:
     - <TermTip term="CAN H / CAN L" tip="The two differential data wires (usually yellow = High, green = Low) that carry CAN bus messages between devices." /> wiring (no loose WAGO/crimps, not swapped).
     - **Duplicate or wrong CAN IDs**.
     - <TermTip term="120-Ohm termination" tip="Resistors placed at both physical ends of the CAN bus to prevent signal reflections and communication errors." /> at both ends of the bus.

4. **Software & Sensors (Commands, Mode & Limits)**
   - Are you in the right mode (**Teleop** vs. **Auto**)?
   - Is a **limit switch** or soft limit preventing movement?
   - Check dashboard telemetry to see if the command is actually being scheduled and sending a non-zero output.

<LessonQuiz :questions="[
  {
    prompt: 'What is the very first thing to check when a robot or mechanism will not power on or move?',
    options: [
      'Re-deploy robot code',
      'Battery voltage, main breaker, and PDH channel breaker',
      'Swap the CAN H and CAN L wires'
    ],
    answer: 1,
    explanation: 'Always verify power first—if the battery, main breaker, or PDH channel is off, nothing else can run.'
  },
  {
    prompt: 'In the Driver Station, which indicators should be green before expecting the robot to drive?',
    options: [
      'Communications, Robot Code, and Joysticks',
      'Only Communications',
      'Only Battery Voltage'
    ],
    answer: 0,
    explanation: 'You need active Communications, running Robot Code, and detected Joysticks (plus Enabled state) to drive.'
  },
  {
    prompt: 'A motor controller is missing or blinking red in Phoenix Tuner X / REV Hardware Client. What should you check?',
    options: [
      'Joystick USB port order',
      'CAN H/L wiring, CAN IDs, and 120-Ohm termination',
      'Driver Station laptop Wi-Fi'
    ],
    answer: 1,
    explanation: 'Missing or faulted CAN devices usually point to loose/swapped CAN wires, duplicate IDs, or missing termination.'
  },
  {
    prompt: 'Power, Driver Station, and CAN are all healthy, but an elevator still will not move up. What is a likely cause?',
    options: [
      'A tripped limit switch, soft limit, or unscheduled command in code',
      'The 120A main breaker is open',
      'The robot radio is unplugged'
    ],
    answer: 0,
    explanation: 'When power, comms, and CAN are all healthy, check software: mode, command scheduling, and limit switches.'
  }
]" />

## Further Reading (WPILib)

- [Status Light Quick Reference](https://docs.wpilib.org/en/stable/docs/hardware/hardware-basics/status-lights-ref.html)
- [Driver Station Troubleshooting](https://docs.wpilib.org/en/stable/docs/software/driverstation/driver-station.html)
