# 3.1 Software Architecture, State & Deployment

Our robot software is written in **Java** using **WPILib**’s command-based framework. WPILib provides the base classes (`TimedRobot`, `SubsystemBase`, `Command`, and `CommandScheduler`) that organize hardware into modular subsystems and bind them to driver and operator controls.

## Java Modules & WPILib Architecture

- **Base Code (`Robot.java` & `RobotContainer.java`):** `Robot.java` extends WPILib’s `TimedRobot` and runs `CommandScheduler.getInstance().run()` every 20 ms. `RobotContainer.java` instantiates all subsystems and binds buttons/axes from the two joysticks to commands.
- **Subsystems (`SubsystemBase`):**
  - **SwerveSubsystem (CTRE Phoenix 6):** Uses `TalonFX`, `CANcoder`, and `Pigeon2` over the `CANivore` bus.
  - **AcquisitionSubsystem (REVLib):** Uses `SparkMax` + `NEO 1.1` and reads the wired **Limit Switch** to stop when a game piece is acquired.
  - **ShooterSubsystem (REVLib):** Uses two `SparkFlex` controllers (Leader/Follower) driving two `NEO Vortex` motors.
- **Operator Interface:** The **Driver Station** reads **Joystick 1 (Driver)** for swerve translation/rotation and **Joystick 2 (Operator)** for acquisition and shooter commands.

```mermaid
flowchart TB
    subgraph DS_Group["Driver Station & Controls"]
        DS[Driver Station]
        J1[Joystick 1: Driver<br/>Swerve Drive]
        J2[Joystick 2: Operator<br/>Mechanisms]
        J1 --> DS
        J2 --> DS
    end

    subgraph WPILib["WPILib Base Code (Java)"]
        Robot[Robot.java<br/>extends TimedRobot]
        Container[RobotContainer.java<br/>Button & Axis Bindings]
        Scheduler[CommandScheduler<br/>20ms Loop]
        Robot --> Scheduler
        DS -->|USB/Network| Container
        Container --> Scheduler
    end

    subgraph Subsystems["Subsystem Modules (extends SubsystemBase)"]
        Swerve[SwerveSubsystem<br/>CTRE Phoenix 6]
        Acq[AcquisitionSubsystem<br/>REV SPARK MAX + NEO 1.1 + Limit Switch]
        Shooter[ShooterSubsystem<br/>2x REV SPARK Flex + 2x NEO Vortex]
    end

    Scheduler --> Swerve
    Scheduler --> Acq
    Scheduler --> Shooter
```

## Robot & Mechanism State Diagram

The **Driver Station** controls the robot’s top-level mode (`Disabled`, `Autonomous`, `Teleop`). During `Teleop`, inputs from the two joysticks trigger state transitions in the subsystems.

```mermaid
stateDiagram-v2
    [*] --> Disabled
    Disabled --> Autonomous : DS Enable Auto
    Disabled --> Teleop : DS Enable Teleop
    Autonomous --> Disabled : DS Disable
    Teleop --> Disabled : DS Disable

    state Teleop {
        [*] --> Idle
        Idle --> Driving : Joystick 1 (Driver) Moved
        Driving --> Idle : Joystick 1 Released

        Idle --> Acquiring : Joystick 2 (Operator) Intake Button
        Acquiring --> HasGamePiece : Limit Switch Triggered

        HasGamePiece --> SpinningUp : Joystick 2 (Operator) Shoot Button
        SpinningUp --> Firing : Flywheel At Target RPM
        Firing --> Idle : Shot Complete
    }
```

## Compiling & Deploying Over Wi-Fi via the Radio

1. **Compile (`./gradlew build`):**
   - <TermTip term="GradleRIO" tip="WPILib's build and deploy tool that compiles Java/C++ robot code and pushes it to the roboRIO/SystemCore over the network." /> compiles your `.java` files into bytecode and packages them into a single `.jar` file alongside vendor libraries (**WPILib**, **CTRE Phoenix 6**, and **REVLib**).
2. **Connect Over Wi-Fi:**
   - Your development laptop connects to the robot’s Wi-Fi network broadcast by the **Robot Radio**.
3. **Deploy (`./gradlew deploy`):**
   - GradleRIO discovers the **2027 SystemCore** on the robot network, transfers the compiled `.jar` over Wi-Fi through the **Robot Radio**, and restarts the Java robot process.
4. **Run & Monitor:**
   - Once the code starts, the **Driver Station** automatically connects over the same radio link so you can enable `Teleop` or `Autonomous` and view live telemetry.
