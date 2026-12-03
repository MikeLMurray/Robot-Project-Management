# 2.2 REV Ecosystem & Mechanisms

Our non-drivetrain mechanisms—such as the **Acquisition (Intake)** and **Flywheel Shooter**—are built on the **REV Robotics** ecosystem. REV motor controllers connect to the **2027 SystemCore** over its onboard CAN bus, receive 12V power from the **REV PDH**, and support direct sensor inputs like limit switches and encoders.

## Core Components

- **2027 SystemCore (Main Controller):** Runs mechanism subsystem code, sends velocity/duty-cycle setpoints over CAN, and reads motor and sensor feedback.
- **REV PDH (Power Distribution Hub):** Supplies 12V power to each SPARK controller over protected 40A channels.
- **Acquisition Mechanism (NEO 1.1 + SPARK MAX + Limit Switch):**
  - **REV SPARK MAX:** Drives the **NEO 1.1** brushless motor and reads its integrated Hall-effect encoder.
  - **Limit Switch:** Wired directly into the SPARK MAX data port to detect physical end-stops or game-piece contact, allowing the controller to stop or trigger software logic immediately.
- **Flywheel Shooter (2× NEO Vortex + 2× SPARK Flex):**
  - **REV SPARK Flex:** High-power controller designed for the **NEO Vortex** brushless motor.
  - **2× NEO Vortex Motors:** Configured in a **Leader / Follower** pair—the SystemCore commands the Leader SPARK Flex to a target RPM, and the Follower SPARK Flex mirrors its output so both motors spin the flywheel together.

## REV Mechanism Topology

```mermaid
flowchart LR
    SC[2027 SystemCore]
    PDH[REV PDH 12V]

    subgraph Acq["Acquisition Mechanism"]
        SMax[REV SPARK MAX]
        Neo11[NEO 1.1 Motor<br/>+ Integrated Encoder]
        Limit[Limit Switch]
        SMax -->|Power + Phase| Neo11
        Limit -->|Hard-Stop / Sensor| SMax
    end

    subgraph Shooter["Flywheel Shooter"]
        SF1[SPARK Flex<br/>Leader]
        SF2[SPARK Flex<br/>Follower]
        V1[NEO Vortex #1]
        V2[NEO Vortex #2]
        Flywheel((Flywheel))
        SF1 --> V1
        SF2 --> V2
        V1 --> Flywheel
        V2 --> Flywheel
    end

    SC <-->|CAN| SMax
    SC <-->|CAN| SF1
    SF1 -.->|Leader/Follower CAN| SF2
    PDH -->|12V 40A| SMax
    PDH -->|12V 40A| SF1
    PDH -->|12V 40A| SF2
```

## Check Your Understanding

<script setup>
import RevQuiz from '../.vitepress/components/RevQuiz.vue'
</script>

<RevQuiz />
