# 2.3 Sensors & Feedback

Without sensors, a robot runs <TermTip term="open-loop" tip="Sending power to a motor without sensor feedback—the software does not know if the mechanism reached its target." />—it sends power to a motor and hopes it reaches the right spot. Sensors close the loop by measuring what actually happened so software can adjust in real time.

```mermaid
flowchart LR
  Enc["Encoders\n(Position & Speed)"] --> Sub["Subsystems\n(Swerve & Mechanisms)"]
  Limit["Limit Switches /\nBeam Breaks"] --> Sub
  Gyro["Gyro / IMU\n(Heading)"] --> Pose["Robot Pose &\nField Orientation"]
  Vision["Vision / AprilTags\n(Field Position)"] --> Pose
  Pose --> Sub
```

## Core Sensor Types

- <TermTip term="Encoders" tip="Sensors that measure motor or shaft rotation to report position and speed." /> (Position & <TermTip term="Velocity" tip="How fast a wheel, shaft, or mechanism is moving (speed with direction), usually measured in rotations per second or meters per second." />)
  - Built into motors (like Kraken/Falcon or NEO) or mounted on shafts (like CANcoders).
  - Tell software how far a wheel has rolled, how fast a flywheel is spinning, or what angle an arm/elevator is at.

- <TermTip term="Gyro" tip="Inertial Measurement Unit (IMU) sensor that measures the robot's rotation rate and heading angle." /> / IMU (<TermTip term="Heading" tip="The compass-like angle the robot is facing on the field, used for field-oriented swerve drive." /> & Rotation)
  - Measures which way the robot is facing on the field.
  - Essential for **field-oriented swerve drive**, so pushing forward on the joystick always drives away from the driver wall regardless of robot rotation.

- **Limit Switches & <TermTip term="Beam Breaks" tip="Optical sensors that detect when a game piece interrupts an infrared beam, commonly used in intakes and shooters." /> (Events & Hard Stops)**
  - Simple on/off sensors that detect when a mechanism reaches the end of its travel or when a game piece enters an intake.
  - Used to zero encoders safely and stop motors before they hit mechanical limits.

- **Vision & AprilTags (Field-Relative Pose & Alignment)**
  - Cameras detect <TermTip term="AprilTags" tip="High-contrast 2D fiducial markers placed around the field that cameras use to calculate exact robot position and angle." /> placed around the field to calculate the robot's exact position and angle on the field.
  - Software fuses AprilTag measurements with wheel encoders and the gyro to correct drift over a match, and can auto-align to scoring targets.

## Why This Matters for the System

- **Consistency:** Closed-loop control (using sensors) behaves the same even as battery voltage drops.
- **Safety:** Limit switches and position feedback prevent mechanisms from over-traveling and breaking hardware.
- **Automation:** Combining encoders, gyro, and AprilTags lets autonomous routines and driver-assist features line up reliably.

<LessonQuiz :questions="[
  {
    prompt: 'What is the main difference between open-loop and closed-loop control?',
    options: [
      'Open-loop uses CANivore while closed-loop uses Native CAN',
      'Open-loop sends motor power without feedback; closed-loop uses sensor measurements to adjust',
      'Closed-loop only works during Autonomous mode'
    ],
    answer: 1,
    explanation: 'Closed-loop control reads sensors (like encoders or gyros) to continuously correct the motor output.'
  },
  {
    prompt: 'Which sensor is essential for field-oriented swerve drive so forward on the joystick always drives away from the driver wall?',
    options: [
      'Limit switch',
      'Beam break sensor',
      'Gyro / IMU'
    ],
    answer: 2,
    explanation: 'The Gyro / IMU tracks the robot heading on the field so drive commands stay field-oriented.'
  },
  {
    prompt: 'How do Vision and AprilTags help the robot during a match?',
    options: [
      'They replace the need for wheel encoders completely',
      'They calculate field-relative position to correct drift and help auto-align to targets',
      'They regulate battery voltage to prevent brownouts'
    ],
    answer: 1,
    explanation: 'AprilTag measurements are fused with wheel encoders and the gyro to keep the robot pose accurate and align to targets.'
  },
  {
    prompt: 'What is a common use for a limit switch or beam break sensor?',
    options: [
      'Detecting hard stops or game pieces and zeroing encoders safely',
      'Measuring wheel RPM at high speed',
      'Broadcasting Wi-Fi telemetry to the Driver Station'
    ],
    answer: 0,
    explanation: 'Limit switches and beam breaks provide simple on/off detection for mechanism limits and game-piece presence.'
  }
]" />

## Further Reading (WPILib)

- [WPILib Sensors Overview](https://docs.wpilib.org/en/stable/docs/hardware/sensors/sensors-overview.html)
- [AprilTags & Vision Processing](https://docs.wpilib.org/en/stable/docs/software/vision-processing/apriltag/apriltag-intro.html)

