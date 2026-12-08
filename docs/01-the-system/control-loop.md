# 1.3 End-to-End Control Loop

Every 20 milliseconds (50 times per second), the robot runs a complete cycle from **operator input** to **physical motion** and **feedback**. Understanding this loop helps you see how software, networking, power, and hardware work together as one system.

```mermaid
flowchart TD
  DS["Driver Station\n(Joysticks & Mode)"] -->|Wi-Fi / Ethernet| Radio["Robot Radio"]
  Radio -->|Ethernet| Core["SystemCore / roboRIO\n(20 ms Loop)"]
  Core -->|CAN Bus| MC["Motor Controllers\n(CTRE / REV)"]
  MC -->|Power| Motor["Motors & Mechanisms"]
  Motor -->|Motion| Sensor["Encoders, Gyro & Sensors"]
  Sensor -->|CAN / DIO| Core
  Core -->|Telemetry| DS
```

## The 4 Stages of One Loop

1. **Input (Driver Station → Robot)**
   - Your joysticks, buttons, and match mode (<TermTip term="Disabled" tip="Safety state where all motor outputs are zeroed, while sensors and telemetry keep running." />, <TermTip term="Autonomous" tip="The 15-second pre-programmed match period where the robot runs without driver input." />, <TermTip term="Teleop" tip="The driver-controlled match period where joysticks and buttons command the robot." />) are packaged by the Driver Station and sent over Wi-Fi to the Robot Radio, then over Ethernet into the **SystemCore / roboRIO**.

2. **Decision (Software & Commands)**
   - The robot code reads the latest joystick values and sensor readings, runs the active **Commands** and **Subsystems**, and calculates target outputs (like wheel speeds or arm angles).

3. **Action (CAN Bus → Motors)**
   - Those target commands travel over the <TermTip term="CAN bus" tip="Controller Area Network: a two-wire daisy-chained communication bus connecting the roboRIO/SystemCore to motor controllers, PDH, and sensors." /> to the **CTRE** or **REV** motor controllers.
   - Each motor controller uses power from the <TermTip term="PDH" tip="Power Distribution Hub: splits 12V battery power into protected channels and reports voltage/current telemetry." /> to drive its motor with the requested voltage or current.

4. **Feedback (Sensors → Software & Telemetry)**
   - <TermTip term="Encoders" tip="Sensors that measure motor or shaft rotation to report position and speed." />, <TermTip term="gyros" tip="Inertial sensors that measure the robot's rotation and heading on the field." />, and **limit switches** measure what actually happened and send that data back to the motor controllers and **SystemCore / roboRIO**.
   - The robot uses that feedback on the very next loop to stay accurate, and sends <TermTip term="telemetry" tip="Live robot data (battery voltage, motor currents, sensor values, and logs) sent back to the Driver Station or dashboard." /> back to the Driver Station so the drive team and pit crew can see what the robot is doing.

## Why 20 ms Matters

- **Fast enough to feel instant:** At 50 Hz, driver inputs feel responsive and closed-loop controllers can react smoothly.
- **If a loop runs slow (overrun):** Commands lag, mechanisms can overshoot, and the Driver Station will warn about loop overruns.
- **If any link breaks:** A disconnected radio, a bad CAN wire, or an unplugged sensor breaks the loop—which is why we check the system from end to end when troubleshooting.

## Further Reading (WPILib)

- [FRC Driver Station Powered by NI LabVIEW](https://docs.wpilib.org/en/stable/docs/software/driverstation/driver-station.html)
- [TimedRobot & Periodic Loop](https://docs.wpilib.org/en/stable/docs/software/vscode-overview/creating-robot-program.html)
