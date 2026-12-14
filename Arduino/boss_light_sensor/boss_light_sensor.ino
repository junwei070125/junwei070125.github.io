const int SENSOR_PIN = A0;
const int LIGHT_THRESHOLD = 900;

bool lightLatched = false;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int lightValue = analogRead(SENSOR_PIN);
  bool lightDetected = lightValue >= LIGHT_THRESHOLD;

  if (lightDetected && !lightLatched) {
    lightLatched = true;
    Serial.println("ATTACK");
  } else if (!lightDetected && lightLatched) {
    lightLatched = false;
    Serial.println("READY");
  }

  delay(20);
}