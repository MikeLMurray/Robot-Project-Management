# 2.1 CTRE Ecosystem & Swerve Drive

Our swerve drivetrain is built on the **CTRE (Cross The Road Electronics) Phoenix 6** ecosystem. Unlike separate motors and controllers, CTRE’s swerve hardware integrates the motor, controller, and high-resolution sensing into a tightly coupled, CAN FD–connected system.

## Core Components

- **2027 SystemCore (Main Controller):** Runs robot code and computes the target speed and angle for each of the four swerve modules.
- **CTRE CANivore (CAN FD Interface):** Connects to the SystemCore over USB and creates a dedicated, high-speed **CAN FD** bus for the drivetrain. Isolating swerve traffic on the CANivore keeps control loops and odometry fast and deterministic.
- **Drive Motor (CTRE TalonFX):** A brushless motor with an integrated TalonFX controller. It spins the wheel to match the commanded velocity and uses its **integrated rotor encoder** to measure wheel speed and distance traveled for odometry.
- **Steer Motor (CTRE TalonFX):** A second TalonFX on each module that rotates the wheel’s azimuth (direction). It runs closed-loop position control using feedback from the module’s encoders.
- **Motor & Module Encoders:**
  - **Integrated TalonFX Rotor Encoder:** Built into every TalonFX; provides high-resolution *relative* position and velocity of the motor shaft.
  - **CTRE CANcoder (Absolute Encoder):** Mounted on the module’s steering shaft. Because it is an *absolute* magnetic encoder, it always knows the wheel’s exact steering angle at power-on without needing to re-zero.
- **Pigeon 2.0 IMU:** A 9-axis inertial measurement unit on the CANivore bus that reports the robot’s heading (yaw) for field-oriented driving.

## CTRE Swerve Topology

```mermaid
flowchart LR
    SC[2027 SystemCore] <-->|USB| CANivore[CTRE CANivore]

    subgraph Bus["CAN FD Bus (Swerve Drivetrain)"]
        direction TB
        subgraph Mod["Swerve Module (x4)"]
            Drive[Drive TalonFX<br/>+ Integrated Encoder]
            Steer[Steer TalonFX<br/>+ Integrated Encoder]
            CANcoder[CTRE CANcoder<br/>Absolute Steer Encoder]
            CANcoder -.->|Fused Feedback| Steer
        end
        Pigeon[Pigeon 2.0 IMU]
    end

    CANivore <-->|CAN FD| Drive
    CANivore <-->|CAN FD| Steer
    CANivore <-->|CAN FD| CANcoder
    CANivore <-->|CAN FD| Pigeon
```

## Check Your Understanding

<script setup>
import CtreQuiz from '../.vitepress/components/CtreQuiz.vue'
</script>

<CtreQuiz />
