/*
 * DESIGN PHILOSOPHY: Quiet Modernism
 * Shared project data — edit this file to update all project content.
 */

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  overview: string;
  contributions: string[];
  technologies: string[];
  outcomes: string[];
  image: string;
  gallery?: string[];
  github?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "project-1",
    number: "01",
    title: "STM32 Remote Debugger",
    tagline: "Raspberry Pi CM4 + STLINK-V3MODS",
    overview:
      "Designed and assembled a custom carrier board enabling remote firmware development and real-time debugging of STM32 microcontrollers over Ethernet.",
    contributions: [
      "Designed a multi-layer PCB using KiCad integrating Raspberry Pi CM4 and STLINK-V3MODS.",
      "Implemented remote SWD debugging using OpenOCD and GDB server.",
      "Routed high-speed interfaces (Ethernet, USB, SD card) with signal integrity considerations.",
      "Developed a flexible power architecture supporting PoE and USB-C with current limiting and protection.",
      "Assembled, tested and validated the board on real STM32 targets.",
    ],
    technologies: [
      "STM32",
      "Raspberry Pi CM4",
      "STLINK-V3MODS",
      "PoE",
      "USB-C",
      "OpenOCD",
      "GDB",
      "KiCad",
    ],
    outcomes: [
      "Enabled remote flashing, breakpoints and debugging without direct connection to the hardware.",
      "Overcame high-density component soldering and multi-rail power challenges.",
    ],
    image: "/photos/finished-front.webp",
    gallery: [
      "/photos/finished-front.webp",
      "/photos/finished-back.webp",
      "/photos/routing-front.webp",
      "/photos/routing-back.webp",
    ],
  },
  {
    id: "project-2",
    number: "02",
    title: "Water Reservoir Irrigation Controller",
    tagline: "STM32 Nucleo Multi-Zone System",
    overview:
      "Developed an embedded controller for a scaled-down, multi-zone water reservoir irrigation system, automating pump operation and water distribution.",
    contributions: [
      "Designed firmware on an STM32 Nucleo MCU to control pump speed (PWM), servo valves and water level sensing via an ultrasonic sensor.",
      "Implemented UART and GPIO interfaces for manual control, terminal reporting, RGB LED indicators and dual seven-segment displays.",
      "Wrote scaled-time simulation logic so a full 24-hour irrigation cycle could run in a short demo.",
      "Assembled a timer board PCB to keep track of and display system time.",
      "Created a breadboard prototype to test and validate real-time operation.",
      "Designed a custom PCB shield to replace the breadboard prototype, integrating all sensor and actuator connections.",
    ],
    technologies: [
      "STM32",
      "PWM Motor Control",
      "Ultrasonic Distance Sensor",
      "Servo Motors",
      "UART",
      "GPIO",
      "RGB LEDs",
      "Dual Seven-Segment Display",
      "C",
      "VS Code",
      "Proteus",
    ],
    outcomes: [
      "Automated multi-zone irrigation end to end, from water-level sensing to pump and valve control.",
      "Enabled visualization of water levels, pump operations and timings via terminal and display.",
      "Took the design from problem statement to breadboard prototype to a custom PCB shield.",
    ],
    image: "/photos/PCB.PNG",
    gallery: ["/photos/PCB.PNG", "/photos/timer-board.webp"],
  },
  {
    id: "project-3",
    number: "03",
    title: "Engine Test Bench and Diagnostics System",
    tagline: "Ford F-150 & Escape OEM Harness Integration",
    overview:
      "Designed and built a modular engine test bench using OEM harnesses from a Ford F-150 and a Ford Escape to safely test and validate fuel injectors, ignition components, throttle bodies and crankshaft systems without requiring a complete vehicle.",
    contributions: [
      "Reverse-engineered OEM engine harnesses to isolate and interface with fuel injectors, ignition coils and throttle bodies.",
      "Designed a motor-driven flywheel system with Arduino-based speed control and RPM display via LCD interface to mechanically rotate the engine, enabling controlled crankshaft testing.",
      "Built a spark plug test enclosure with a handheld enabling switch and protective container to ensure safe ignition testing.",
      "Designed an injector test system with a transparent acrylic enclosure for spray pattern visualization.",
      "Created a standalone throttle body tester to validate actuation and response.",
    ],
    technologies: [
      "Arduino",
      "PWM Motor Control",
      "Fuel Injectors",
      "Spark Plugs",
      "Ignition Coils",
      "Wiring Harnesses",
      "C++",
      "Arduino IDE",
      "LCD Interface (I2C)",
    ],
    outcomes: [
      "Enabled controlled crankshaft rotation and subsystem testing without a full vehicle.",
      "Provided safe, repeatable diagnostics for ignition, injection and throttle systems.",
      "Combined mechanical, electrical and embedded control design into a unified automotive testing project.",
    ],
    image: "/photos/wiring harness.webp",
  },
  {
    id: "project-4",
    number: "04",
    title: "Appliance Energy Monitoring Prototype",
    tagline: "Real-Time Power Usage Detection",
    overview:
      "Designed and built a low-cost embedded system to monitor appliance voltage and current levels and estimate power usage in order to identify inefficient household devices.",
    contributions: [
      "Interfaced voltage and AC current sensors with an STM32 microcontroller for real-time measurement of electrical loads.",
      "Designed a voltage divider circuit to safely scale voltage inputs within the microcontroller's limits.",
      "Configured and calibrated 12-bit ADC for accurate voltage and current readings.",
      "Programmed C++ logic to calculate real-time power and evaluate energy thresholds.",
      "Integrated an LCD display to show live voltage, current and power calculation.",
      "Implemented LED indicators to visually signal different energy usage modes (normal, high, over threshold).",
    ],
    technologies: [
      "STM32",
      "C++",
      "ADC",
      "LCD Interface",
      "LEDs",
      "Voltage Dividers",
    ],
    outcomes: [
      "Successfully demonstrated real-time voltage, current and power monitoring.",
      "Created simple visual feedback with LEDs and LCD display.",
      "Integrated firmware and hardware into a functional and safe prototype.",
    ],
    image:
      "/photos/ST_NUCLEO-F446RE_Nucleo_Development_Board_STM32F4_Series_Arduino_Compatible.webp",
  },
];
