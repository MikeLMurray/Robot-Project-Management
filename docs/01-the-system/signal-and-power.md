# 1.2 Power & <TermTip term="CAN" tip="Controller Area Network: a two-wire daisy-chained communication bus connecting the roboRIO/SystemCore to motor controllers, PDH, and sensors." /> Topology

Every motor controller on the robot sits at the intersection of two networks: **Power** (delivering electrical energy from the battery) and **CAN** (carrying commands and sensor feedback between software and hardware).

### Power Distribution (12V)
- **12V Battery & Main Breaker:** All electrical energy starts at the 12V battery and passes through the main 120A breaker, which acts as the master safety shutoff.
- **REV Power Distribution Hub (PDH):** The PDH splits the main 12V feed into individual, protected channels:
  - **High-current channels** (40A breakers) power drivetrain and mechanism motor controllers (CTRE TalonFX, REV SPARK Flex/MAX).
  - **Low-current / auxiliary channels** power the 2027 SystemCore, Robot Radio, and CANivore.

### CAN Bus Topology (Data)
- **SystemCore (Main Controller):** Runs robot code and sends control setpoints while reading telemetry.
- **CANivore (<TermTip term="CAN FD Bus" tip="Controller Area Network Flexible Data-Rate: a high-speed CAN bus used by CTRE CANivore for fast, deterministic swerve drivetrain control." />):** A dedicated, high-speed CAN FD network for the swerve drivetrain (TalonFX drive/steer motors and CANcoders). Isolating swerve traffic on the CANivore keeps odometry and control loops fast and deterministic.
- **SystemCore CAN Bus:** Connects mechanism controllers (REV SPARK Flex/MAX) and the PDH (for battery voltage and per-channel current telemetry) back to the SystemCore.

```mermaid
flowchart TB
    subgraph Power["Power Distribution (12V)"]
        Batt[12V Battery] --> Breaker[120A Main Breaker]
        Breaker --> PDH[REV PDH]
    end

    subgraph Control["Control & Networking"]
        Radio[Robot Radio] <--> SC[2027 SystemCore]
        SC <--> CANivore[CTRE CANivore]
    end

    subgraph Actuators["Motor Controllers & Sensors"]
        Talon[CTRE TalonFX Swerve + CANcoders]
        Spark[REV SPARK Flex/MAX]
    end

    %% Power connections
    PDH -->|12V Aux| SC
    PDH -->|12V Aux| Radio
    PDH -->|12V Aux| CANivore
    PDH -->|12V 40A| Talon
    PDH -->|12V 40A| Spark

    %% CAN connections
    CANivore <-->|CAN FD| Talon
    SC <-->|CAN| Spark
    SC <-->|CAN Telemetry| PDH
```

## Interactive Flow Explorer

Use the toggles below to trace how **12V Power**, **Software Commands**, and **Sensor Feedback** move through the robot. Click any component to inspect its role before moving on to the quiz.

<script setup>
import FlowExplorer from '../.vitepress/components/FlowExplorer.vue'
import SystemQuiz from '../.vitepress/components/SystemQuiz.vue'
</script>

<FlowExplorer />

## Check Your Understanding

<SystemQuiz />

## Further Reading (WPILib)

- [Wiring the FRC Control System](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-1/index.html)
- [FRC CAN Bus](https://docs.wpilib.org/en/stable/docs/hardware/hardware-basics/can-wiring-basics.html)
