export const vivaData = [
  {
    topic: "Mobile Robot Assembly",
    course: "AIT332 Robotics Lab",
    aim: "To assemble and control a mobile robot using Arduino Uno, DC motors, and L298N Motor Driver Module for forward, backward, and stop operations.",
    theory: "A mobile robot is an automatically controlled vehicle capable of moving in different directions using motors and wheels. In this experiment, Arduino Uno is used as the main controller to provide signals to the L298N Motor Driver Module. The motor driver controls the direction and speed of the DC motors based on the program uploaded to Arduino.\n\nThe chassis acts as the body of the robot, while the battery provides power to the circuit. Jumper wires are used for electrical connections. By changing the input signals to the motor driver, the robot can move forward, backward, or stop.",
    procedure: [
      "Assemble the chassis kit properly.",
      "Fix the DC motors to the chassis.",
      "Connect the motors to OUT1, OUT2, OUT3, and OUT4 of the L298N Motor Driver Module.",
      "Connect the motor driver pins to the Arduino Uno according to the circuit diagram.",
      "Connect the 9V battery to the motor driver power input.",
      "Connect all GND pins together for common grounding.",
      "Upload the Arduino program for forward, stop, and backward movement.",
      "Power ON the circuit and observe the robot movement."
    ],
    jumperWires: [
      { type: "Male to Male", count: 0 },
      { type: "Female to Female", count: 0 },
      { type: "Male to Female", count: 7 }
    ],
    equipment: [
      "Arduino Uno",
      "Chassis Kit",
      "DC Motors",
      "L298N Motor Driver Module",
      "9V Battery",
      "Jumper Wires & Connectors",
      "Screwdrivers, Nuts and Bolts"
    ],
    wiring: {
      "L298N to Arduino": [
        { from: "IN1", to: "D9" },
        { from: "IN2", to: "D10" },
        { from: "IN3", to: "D11" },
        { from: "IN4", to: "D12" },
        { from: "ENA", to: "D5" },
        { from: "ENB", to: "D6" },
        { from: "GND", to: "GND" },
        { from: "VCC", to: "9V Battery" }
      ],
      "L298N to Motors": [
        { from: "OUT1", to: "Motor 1 (+)" },
        { from: "OUT2", to: "Motor 1 (-)" },
        { from: "OUT3", to: "Motor 2 (+)" },
        { from: "OUT4", to: "Motor 2 (-)" }
      ]
    },
    codes: [
      {
        title: "Mobile Robot Base Code",
        code: `#define ENA 5
#define ENB 6
#define IN1 9
#define IN2 10
#define IN3 11
#define IN4 12

void setup()
{
  pinMode(ENA, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
}

void loop()
{
  // Forward
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
  analogWrite(ENA, 150);
  analogWrite(ENB, 150);
  delay(2000);

  // Stop
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, LOW);
  delay(1000);

  // Backward
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
  analogWrite(ENA, 150);
  analogWrite(ENB, 150);
  delay(2000);

  // Stop
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, LOW);
  delay(1000);
}`
      }
    ],
    observations: [
      { action: "Forward", result: "Robot moves in forward direction" },
      { action: "Stop", result: "Robot stops completely" },
      { action: "Backward", result: "Robot moves in backward direction" }
    ],
    questions: [
      { q: "What is the purpose of Arduino Uno?", a: "Arduino Uno is the main controller used to control the robot." },
      { q: "What is a chassis kit?", a: "A chassis kit is the body/frame of the robot where all parts are mounted." },
      { q: "Why are DC motors used?", a: "DC motors are used for robot movement." },
      { q: "What is the function of the L298N motor driver?", a: "It controls the speed and direction of DC motors." },
      { q: "Why can’t motors be connected directly to Arduino?", a: "Arduino cannot supply enough current to drive motors directly." },
      { q: "What is the purpose of a 9V battery?", a: "The battery provides power to the robot." },
      { q: "What are jumper wires used for?", a: "Jumper wires are used for electrical connections between components." },
      { q: "Why is a screwdriver needed?", a: "A screwdriver is used to assemble and tighten robot parts." },
      { q: "What type of board is Arduino Uno?", a: "It is a microcontroller board." },
      { q: "Which IC is commonly used in L298N?", a: "L298 dual H-bridge IC." },
      { q: "What is the function of a motor driver in robotics?", a: "It acts as an interface between Arduino and motors." },
      { q: "What is meant by robot assembly?", a: "Connecting and fixing all robot components together." },
      { q: "How many motors are usually used in a simple mobile robot?", a: "Normally two DC motors." },
      { q: "What happens if wiring is wrong?", a: "The robot may not work or components may get damaged." },
      { q: "What is polarity?", a: "Correct positive and negative terminal connection." },
      { q: "What happens if battery polarity is reversed?", a: "The circuit may fail or components can be damaged." },
      { q: "What are the outputs of Arduino Uno?", a: "Digital and analog output pins." },
      { q: "What is the input voltage of Arduino Uno?", a: "Usually 7V–12V." },
      { q: "Why is L298N called a dual motor driver?", a: "Because it can control two motors simultaneously." },
      { q: "What is the main advantage of a mobile robot?", a: "It can move automatically from one place to another." },
      { q: "Which component controls robot movement?", a: "DC motors." },
      { q: "Which component acts as the brain of the robot?", a: "Arduino Uno." },
      { q: "What is the purpose of wheels in the chassis kit?", a: "They help the robot move." },
      { q: "What are the basic steps in robot assembly?", a: "* Assemble chassis\n* Fix motors\n* Connect motor driver\n* Connect Arduino\n* Connect battery\n* Upload program\n* Test robot" },
      { q: "What precautions should be taken during assembly?", a: "* Correct wiring\n* Tight connections\n* Proper polarity\n* Avoid short circuits" }
    ]
  },
  {
    topic: "Familiarization with Arduino IDE and Microcontroller I/O Interfacing",
    course: "AIT332 Robotics Lab",
    equipment: [
      "Arduino Uno",
      "USB Cable for Arduino",
      "LED",
      "220Ω Resistor",
      "Breadboard and Jumper Wires",
      "Computer with Arduino IDE Installed"
    ],
    wiring: {
      "Basic LED": [
        { from: "LED Anode (+)", to: "D13 via 220Ω Resistor" },
        { from: "LED Cathode (-)", to: "GND" }
      ]
    },
    codes: [
      {
        title: "Basic LED Blinking",
        code: `void setup()
{
  pinMode(13, OUTPUT);
}

void loop()
{
  digitalWrite(13, HIGH);
  delay(1000);

  digitalWrite(13, LOW);
  delay(1000);
}`
      }
    ],
    aim: "To familiarize with Arduino IDE and perform microcontroller I/O interfacing using Arduino Uno and an LED.",
    theory: "Arduino Uno is a microcontroller development board used for interfacing input and output devices. Arduino IDE is used to write, compile, and upload programs to the Arduino board through a USB cable.\n\nIn this experiment, an LED is interfaced as an output device to demonstrate digital output operation.\n\nBy programming the Arduino, different output devices can be controlled and monitored successfully.",
    procedure: [
      "Connect the Arduino Uno to the computer using a USB cable.",
      "Open Arduino IDE on the computer.",
      "Connect the LED to pin 13 using a 220Ω resistor on the breadboard.",
      "Write the Arduino program for LED blinking.",
      "Verify and upload the program to the Arduino Uno board.",
      "Observe the blinking LED."
    ],
    observations: [
      "The LED connected to pin 13 blinked at 1 second intervals successfully."
    ],
    questions: [
      { q: "What is Arduino IDE?", a: "Arduino IDE is software used to write, compile, and upload programs to Arduino boards." },
      { q: "What is Arduino?", a: "Arduino Uno is a microcontroller development board used for electronics and robotics projects." },
      { q: "What is a microcontroller?", a: "A microcontroller is a programmable integrated circuit used to control electronic devices." },
      { q: "What is meant by I/O interfacing?", a: "I/O interfacing means connecting input and output devices to a microcontroller." },
      { q: "What are input devices in Arduino?", a: "Sensors, switches, and buttons are input devices." },
      { q: "What are output devices in Arduino?", a: "LEDs, motors, buzzers, and displays are output devices." },
      { q: "What programming language is used in Arduino IDE?", a: "C/C++ language." },
      { q: "What is the function of the setup() function?", a: "It runs only once when the program starts." },
      { q: "What is the function of the loop() function?", a: "It runs repeatedly after setup()." },
      { q: "What is pinMode() used for?", a: "It sets a pin as INPUT or OUTPUT." },
      { q: "What is digitalWrite() used for?", a: "It gives HIGH or LOW output to a digital pin." },
      { q: "What is digitalRead() used for?", a: "It reads the digital input from a pin." },
      { q: "What is analogWrite() used for?", a: "It generates PWM output." },
      { q: "What is PWM?", a: "PWM (Pulse Width Modulation) is used to control speed or brightness." },
      { q: "What are digital pins?", a: "Pins that work with HIGH and LOW signals." },
      { q: "What are analog pins?", a: "Pins used to read analog voltage values." },
      { q: "How many digital pins are present in Arduino Uno?", a: "14 digital pins." },
      { q: "How many analog pins are present in Arduino Uno?", a: "6 analog pins." },
      { q: "What is the operating voltage of Arduino Uno?", a: "5V." },
      { q: "What is the use of the upload button in Arduino IDE?", a: "It uploads the program to the Arduino board." },
      { q: "What is compilation?", a: "Converting source code into machine code." },
      { q: "Why is a USB cable used with Arduino?", a: "For programming and power supply." },
      { q: "What is Serial Monitor?", a: "A tool used to view data communication between Arduino and computer." },
      { q: "What is baud rate?", a: "Speed of serial communication." },
      { q: "What is the function of GND pin?", a: "It provides ground connection." },
      { q: "What is HIGH in Arduino?", a: "Logic 1 or 5V." },
      { q: "What is LOW in Arduino?", a: "Logic 0 or 0V." },
      { q: "What is breadboard?", a: "A board used for temporary circuit connections without soldering." },
      { q: "What is the use of resistors in interfacing?", a: "To limit current flow." },
      { q: "What is the main advantage of Arduino?", a: "Easy programming and interfacing." }
    ]
  },
  {
    topic: "Interfacing IR and Ultrasonic Sensors with Arduino",
    course: "AIT332 Robotics Lab",
    equipment: [
      "Arduino Uno",
      "IR Sensor",
      "HC-SR04 Ultrasonic Sensor",
      "USB Cable for Arduino",
      "Breadboard and Jumper Wires",
      "Computer with Arduino IDE Installed"
    ],
    wiring: {
      "IR Sensor": [
        { from: "VCC", to: "5V" },
        { from: "GND", to: "GND" },
        { from: "OUT (Data)", to: "A0" }
      ],
      "Ultrasonic Sensor (HC-SR04)": [
        { from: "VCC", to: "5V" },
        { from: "GND", to: "GND" },
        { from: "Trig", to: "D9" },
        { from: "Echo", to: "D10" }
      ]
    },
    codes: [
      {
        title: "IR Sensor Code",
        code: `int ledPin=13;
int IRPin=A0;
int IRStatus=0;
int buzPin=10;

void setup()
{
  pinMode(buzPin,OUTPUT);
  pinMode(IRPin,OUTPUT);
  pinMode(ledPin,OUTPUT);
}
 
void loop()
{
  int IRStatus=analogRead(IRPin);
  if(IRStatus<=200)
  {
    digitalWrite(buzPin,HIGH);
    digitalWrite(ledPin,HIGH);
  }
  else
  {
    digitalWrite(buzPin,LOW);
    digitalWrite(ledPin,LOW);
  }
}`
      },
      {
        title: "Ultrasonic Sensor Code",
        code: `int trigPin = 9;
int echoPin = 10;

void setup()
{
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}

void loop()
{
  long duration;
  int distance;

  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);

  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  duration = pulseIn(echoPin, HIGH);

  // Speed of sound wave divided by 2 (go and back)
  distance = duration * 0.034 / 2;

  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");

  delay(1000);
}`
      }
    ],
    aim: "To demonstrate the interfacing of an IR sensor and an Ultrasonic sensor with Arduino Uno.",
    theory: "An IR sensor is used to detect obstacles using infrared light. The sensor emits an IR signal and detects the reflection when an obstacle is present. An ultrasonic sensor measures distance using sound waves. The HC-SR04 ultrasonic sensor has a Trig pin to send ultrasonic pulses and an Echo pin to receive reflected waves. The data can be monitored on the Serial Monitor.",
    procedure: [
      "Connect the Arduino Uno to the computer using a USB cable.",
      "Open Arduino IDE on the computer.",
      "Connect the IR sensor module to the Arduino.",
      "Connect the HC-SR04 ultrasonic sensor to the Arduino.",
      "Write and upload the program to read data from the sensors.",
      "Observe the outputs on the Serial Monitor."
    ],
    observations: [
      "The IR sensor detected obstacles successfully.",
      "The ultrasonic sensor measured distance in centimeters successfully.",
      "Sensor readings were displayed correctly in the Serial Monitor."
    ],
    questions: [
      { q: "What is an IR sensor?", a: "An IR sensor is used to detect obstacles using infrared light." },
      { q: "What is an ultrasonic sensor?", a: "An ultrasonic sensor measures distance using sound waves." },
      { q: "Name the ultrasonic sensor used in this experiment.", a: "HC-SR04 Ultrasonic Sensor" },
      { q: "What is the function of Arduino Uno?", a: "Arduino Uno controls and processes sensor data." },
      { q: "What are the pins present in HC-SR04?", a: "VCC, Trig, Echo, and GND." },
      { q: "What is the function of the Trig pin?", a: "It sends ultrasonic pulses." },
      { q: "What is the function of the Echo pin?", a: "It receives reflected ultrasonic waves." },
      { q: "What is the operating voltage of HC-SR04?", a: "5V." },
      { q: "What is the purpose of the IR sensor?", a: "To detect nearby objects or obstacles." },
      { q: "What type of signal does an IR sensor use?", a: "Infrared light signal." },
      { q: "What is the use of Serial Monitor?", a: "To display sensor readings on the computer." },
      { q: "Which software is used to program Arduino?", a: "Arduino IDE" },
      { q: "What is the function of jumper wires?", a: "They are used for electrical connections." },
      { q: "What is the function of breadboard?", a: "It helps make temporary circuit connections." },
      { q: "Which Arduino pins are generally used for HC-SR04?", a: "Digital pins for Trig and Echo." },
      { q: "What happens when an obstacle is detected by IR sensor?", a: "The output signal changes." },
      { q: "What is the distance measurement unit used in ultrasonic sensors?", a: "Centimeter (cm)." },
      { q: "What is the main advantage of ultrasonic sensors?", a: "Accurate distance measurement." },
      { q: "What is the main advantage of IR sensors?", a: "Simple and fast obstacle detection." },
      { q: "What are the applications of IR and ultrasonic sensors?", a: "Obstacle detection, robotics, automation, and distance measurement." }
    ]
  },
  {
    topic: "Interfacing DC Motors with Arduino – Speed and Direction Control",
    course: "AIT332 Robotics Lab",
    aim: "To demonstrate speed and direction control of DC motors using an Arduino Uno and L298N motor driver.",
    theory: "A DC motor converts electrical energy into mechanical rotation. Since Arduino cannot supply enough current to drive motors directly, an L298N motor driver module is used. The driver controls motor direction by setting IN pins HIGH or LOW, and motor speed using PWM (Pulse Width Modulation) on the ENA/ENB pins.",
    procedure: [
      "Connect the L298N motor driver to the Arduino Uno as per the circuit diagram.",
      "Connect the DC motor to the L298N OUT1 and OUT2.",
      "Connect a 9V battery to provide power to the L298N.",
      "Ensure the Arduino and L298N share a common ground.",
      "Upload the PWM motor control code using the Arduino IDE.",
      "Observe the motor varying in speed and changing direction."
    ],
    equipment: [
      "Arduino Uno",
      "L298N Motor Driver Module",
      "DC Motor",
      "External Power Supply (9V Battery)",
      "Potentiometer",
      "Jumper Wires and Breadboard",
      "Computer with Arduino IDE Installed"
    ],
    wiring: {
      "Arduino Connections": [
        { from: "D9", to: "ENA (L298N)" },
        { from: "D8", to: "IN1 (L298N)" },
        { from: "D7", to: "IN2 (L298N)" },
        { from: "A0", to: "Potentiometer OUT" },
        { from: "5V", to: "Potentiometer VCC" },
        { from: "GND", to: "Potentiometer GND & L298N GND" }
      ],
      "L298N to Power & Motor": [
        { from: "OUT1", to: "Motor (+)" },
        { from: "OUT2", to: "Motor (-)" },
        { from: "12V", to: "9V Battery +" },
        { from: "GND", to: "9V Battery -" }
      ]
    },
    codes: [
      {
        title: "Speed and Direction Control with Potentiometer",
        code: `int en = 9;
int in1 = 8;
int in2 = 7;
int pot = A0;

void setup()
{
  pinMode(en, OUTPUT);
  pinMode(in1, OUTPUT);
  pinMode(in2, OUTPUT);
}

void loop()
{
  int speedValue = analogRead(pot);
  int motorSpeed = map(speedValue, 0, 1023, 0, 255);

  // Forward
  digitalWrite(in1, HIGH);
  digitalWrite(in2, LOW);
  analogWrite(en, motorSpeed);
  delay(3000);

  // Stop
  analogWrite(en, 0);
  delay(1000);

  // Reverse
  digitalWrite(in1, LOW);
  digitalWrite(in2, HIGH);
  analogWrite(en, motorSpeed);
  delay(3000);

  // Stop
  analogWrite(en, 0);
  delay(1000);
}`
      }
    ],
    observations: [
      "The motor rotated forward at maximum speed when IN1 was HIGH and IN2 was LOW with ENA at 255.",
      "The motor stopped completely when IN1 and IN2 were both LOW.",
      "The motor rotated in reverse at half speed when IN1 was LOW, IN2 was HIGH, and ENA was 128."
    ],
    questions: [
      { q: "What is a DC motor?", a: "A DC motor converts electrical energy into mechanical rotation." },
      { q: "Why is a motor driver required?", a: "Because Arduino cannot supply enough current to drive motors directly." },
      { q: "Which motor driver is commonly used?", a: "L298N Motor Driver Module" },
      { q: "What is the function of Arduino Uno?", a: "Arduino Uno controls motor speed and direction." },
      { q: "What is meant by motor speed control?", a: "Changing the rotation speed of the motor." },
      { q: "What is meant by direction control?", a: "Changing motor rotation between forward and reverse directions." },
      { q: "What is PWM?", a: "PWM (Pulse Width Modulation) is used to control motor speed." },
      { q: "Which Arduino pins support PWM?", a: "D3, D5, D6, D9, D10, and D11." },
      { q: "What is the function of ENA and ENB pins?", a: "They control motor speed." },
      { q: "What is the function of IN1, IN2, IN3, and IN4?", a: "They control motor direction." },
      { q: "What happens if IN1 is HIGH and IN2 is LOW?", a: "Motor rotates in forward direction." },
      { q: "What happens if IN1 is LOW and IN2 is HIGH?", a: "Motor rotates in reverse direction." },
      { q: "What happens if both IN1 and IN2 are LOW?", a: "Motor stops." },
      { q: "What is the operating voltage of Arduino Uno?", a: "5V." },
      { q: "What is the purpose of common ground?", a: "To ensure proper circuit operation." },
      { q: "What type of signal is used for speed control?", a: "PWM signal." },
      { q: "What is analogWrite() used for?", a: "To generate PWM signals." },
      { q: "What is digitalWrite() used for?", a: "To set HIGH or LOW output." },
      { q: "What is the role of the battery?", a: "It provides power to the motors and driver." },
      { q: "What are the applications of DC motor interfacing?", a: "Robotics, automation, vehicles, and industrial control systems." }
    ]
  }
];
