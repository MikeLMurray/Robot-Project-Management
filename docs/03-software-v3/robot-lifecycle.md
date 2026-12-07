# 3.2 Robot Lifecycle & Modes

The Driver Station controls what state the robot is in at any moment. Software responds by running different lifecycle methods and managing which **Commands** are allowed to run.

```mermaid
flowchart LR
  Boot["Power On / Boot\n(robotInit)"] --> Dis["Disabled\n(disabledInit / disabledPeriodic)"]
  Dis <-->|"Enable Auto"| Auto["Autonomous\n(autonomousInit / autonomousPeriodic)"]
  Dis <-->|"Enable Teleop"| Tele["Teleop\n(teleopInit / teleopPeriodic)"]
  Dis <-->|"Enable Test"| Test["Test\n(testInit / testPeriodic)"]
```

## The 4 Robot Modes

- **Disabled**
  - Motors are commanded to zero output by the roboRIO / SystemCore for safety.
  - Sensors, cameras, and telemetry **keep running** so you can check alignments and dashboard values before a match.
  - Entering **Disabled** cancels all active commands.

- **Autonomous (Auto)**
  - Runs at the start of a match with no driver input.
  - `autonomousInit()` schedules your selected auto routine (usually a sequential/parallel command group).
  - `autonomousPeriodic()` runs every 20 ms while enabled in Auto.

- **Teleop**
  - Driver-controlled period.
  - `teleopInit()` cancels any leftover autonomous command and lets default commands (like swerve drive) take over.
  - `teleopPeriodic()` runs every 20 ms while enabled in Teleop.

- **Test**
  - Used in the pit or practice field to test individual subsystems or run system checks without running normal match commands.

## `Init` vs. `Periodic` & the Command Scheduler

- **`*Init()`** runs **once** each time you enter a mode (great for resetting state or scheduling an auto command).
- **`*Periodic()`** runs **every 20 ms** while you stay in that mode.
- **`robotPeriodic()`** runs **every 20 ms in every mode** (even Disabled) and is where the **Command Scheduler** runs—updating subsystems, checking triggers, and executing active commands.

<LessonQuiz :questions="[
  {
    prompt: 'What happens to active commands when the robot enters Disabled mode?',
    options: [
      'They keep running in the background',
      'All active commands are canceled and motors are stopped',
      'Only drivetrain commands are canceled'
    ],
    answer: 1,
    explanation: 'Entering Disabled cancels all running commands and disables motor outputs for safety.'
  },
  {
    prompt: 'Which method runs every 20 ms regardless of whether the robot is Disabled, Auto, or Teleop?',
    options: [
      'autonomousInit()',
      'teleopPeriodic()',
      'robotPeriodic()'
    ],
    answer: 2,
    explanation: 'robotPeriodic() runs every 20 ms in all modes and is where the Command Scheduler executes.'
  },
  {
    prompt: 'How often does an *Init() method (like teleopInit) run?',
    options: [
      'Once each time the robot enters that mode',
      'Every 20 ms while in that mode',
      'Only when the robot is powered on'
    ],
    answer: 0,
    explanation: 'Init methods run once on mode transition, while Periodic methods run every 20 ms.'
  },
  {
    prompt: 'What is Test mode primarily used for?',
    options: [
      'Running the autonomous routine at the start of a match',
      'Checking individual subsystems or running diagnostics in the pit',
      'Increasing motor power limits during Teleop'
    ],
    answer: 1,
    explanation: 'Test mode is for pit/practice diagnostics without running normal match commands.'
  }
]" />

## Further Reading (WPILib)

- [Command-Based Programming](https://docs.wpilib.org/en/stable/docs/software/commandbased/index.html)
- [The Command Scheduler](https://docs.wpilib.org/en/stable/docs/software/commandbased/command-scheduler.html)
