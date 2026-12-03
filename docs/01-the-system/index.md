# 1.1 The Big Picture

A robot works as one connected system: operator controls become software commands, motor controllers turn electrical power into torque, and sensors send feedback back up so software stays accurate.

```mermaid
flowchart LR
    DS[Driver Station] --> Radio[Robot Radio]
    Radio --> SC[2027 SystemCore]
    SC --> CANivore[CTRE CANivore]
    CANivore --> Talon[CTRE TalonFX Swerve]
    SC --> Spark[REV SPARK Flex/MAX]
    Batt[12V Battery] --> PDH[REV PDH]
    PDH --> Talon
    PDH --> Spark