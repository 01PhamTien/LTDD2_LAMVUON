#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <ArduinoJson.h>
#include <DHTesp.h>
#include <time.h>

#if __has_include("secrets.h")
#include "secrets.h"
#else
#define MQTT_HOST ""
#define MQTT_PORT 8883
#define MQTT_USERNAME ""
#define MQTT_PASSWORD ""
#define MQTT_INSECURE_TLS true
#define MQTT_TOPIC_PREFIX "smartfarm"
#define FARM_ID "farm_01"
#define DEVICE_ID "device_01"
#define DEVICE_SOURCE "wokwi"
#endif

// GPIO duoc chon de co the thay the bang ESP32 DevKit V1 that.
static const int DHT_PIN = 15;
static const int GAS_PIN = 34;
static const int SOIL_PIN = 35;
static const int FLAME_PIN = 33;
static const int PIR_PIN = 27;
static const int PUMP_PIN = 25;
static const int FAN_PIN = 26;

static const unsigned long TELEMETRY_INTERVAL_MS = 5000;
static const unsigned long MQTT_RETRY_INTERVAL_MS = 5000;
static const int GAS_LEVEL_MAX = 1000;
static const int FLAME_RAW_THRESHOLD = 3200;

DHTesp dht;
WiFiClientSecure secureClient;
PubSubClient mqttClient(secureClient);

bool pumpOn = false;
bool fanOn = false;
unsigned long lastTelemetryAt = 0;
unsigned long lastMqttAttemptAt = 0;

String topicFor(const char* suffix) {
  return String(MQTT_TOPIC_PREFIX) + "/" + FARM_ID + "/" + DEVICE_ID + "/" + suffix;
}

String isoTimestamp() {
  struct tm timeInfo;
  if (!getLocalTime(&timeInfo, 20)) {
    return "1970-01-01T00:00:00.000Z";
  }
  char buffer[25];
  strftime(buffer, sizeof(buffer), "%Y-%m-%dT%H:%M:%S.000Z", &timeInfo);
  return String(buffer);
}

void applyActuators() {
  digitalWrite(PUMP_PIN, pumpOn ? HIGH : LOW);
  digitalWrite(FAN_PIN, fanOn ? HIGH : LOW);
}

void publishStatus() {
  if (!mqttClient.connected()) return;

  JsonDocument doc;
  doc["schemaVersion"] = 1;
  doc["farmId"] = FARM_ID;
  doc["deviceId"] = DEVICE_ID;
  doc["source"] = DEVICE_SOURCE;
  doc["online"] = true;
  doc["pumpOn"] = pumpOn;
  doc["fanOn"] = fanOn;
  doc["recordedAt"] = isoTimestamp();

  char payload[384];
  serializeJson(doc, payload, sizeof(payload));
  const String topic = topicFor("status");
  mqttClient.publish(topic.c_str(), payload, true);
}

void onMqttMessage(char* topic, byte* payload, unsigned int length) {
  (void)topic;
  JsonDocument doc;
  const DeserializationError error = deserializeJson(doc, payload, length);
  if (error) {
    Serial.println("[MQTT] Lenh JSON khong hop le.");
    return;
  }

  bool changed = false;
  if (!doc["pumpOn"].isNull()) {
    pumpOn = doc["pumpOn"].as<bool>();
    changed = true;
  }
  if (!doc["fanOn"].isNull()) {
    fanOn = doc["fanOn"].as<bool>();
    changed = true;
  }

  if (changed) {
    applyActuators();
    publishStatus();
    Serial.println("[CONTROL] Da cap nhat may bom/quat.");
  }
}

void connectWifi() {
  Serial.print("[WiFi] Dang ket noi Wokwi-GUEST");
  WiFi.mode(WIFI_STA);
  WiFi.begin("Wokwi-GUEST", "", 6);

  const unsigned long startedAt = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - startedAt < 20000) {
    delay(250);
    Serial.print(".");
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println();
    Serial.print("[WiFi] Da ket noi, IP: ");
    Serial.println(WiFi.localIP());
    configTime(0, 0, "pool.ntp.org", "time.nist.gov");
  } else {
    Serial.println();
    Serial.println("[WiFi] Chua ket noi. Firmware se thu lai trong loop.");
  }
}

bool connectMqtt() {
  if (WiFi.status() != WL_CONNECTED) return false;
  if (strlen(MQTT_HOST) == 0 || String(MQTT_HOST).startsWith("YOUR_")) {
    Serial.println("[MQTT] Chua dien MQTT_HOST trong secrets.h.");
    return false;
  }

  lastMqttAttemptAt = millis();
  const String clientId = String("smartfarm-") + DEVICE_ID + "-" + String((uint32_t)ESP.getEfuseMac(), HEX);
  const String statusTopic = topicFor("status");
  const char* willPayload = "{\"schemaVersion\":1,\"farmId\":\"" FARM_ID "\",\"deviceId\":\"" DEVICE_ID "\",\"source\":\"" DEVICE_SOURCE "\",\"online\":false}";

  Serial.print("[MQTT] Dang ket noi ");
  Serial.println(MQTT_HOST);

  const bool connected = mqttClient.connect(
    clientId.c_str(),
    MQTT_USERNAME,
    MQTT_PASSWORD,
    statusTopic.c_str(),
    1,
    true,
    willPayload
  );

  if (connected) {
    Serial.println("[MQTT] Da ket noi HiveMQ.");
    const String controlTopic = topicFor("control");
    mqttClient.subscribe(controlTopic.c_str(), 1);
    publishStatus();
  } else {
    Serial.print("[MQTT] Ket noi that bai, state=");
    Serial.println(mqttClient.state());
  }
  return connected;
}

void publishTelemetry() {
  TempAndHumidity climate = dht.getTempAndHumidity();
  if (isnan(climate.temperature) || isnan(climate.humidity)) {
    Serial.println("[SENSOR] DHT22 chua co du lieu hop le.");
    return;
  }

  const int soilRaw = analogRead(SOIL_PIN);
  const int soilMoisture = constrain(map(soilRaw, 0, 4095, 100, 0), 0, 100);

  const int gasRaw = analogRead(GAS_PIN);
  const int gasLevel = constrain(map(gasRaw, 0, 4095, 0, GAS_LEVEL_MAX), 0, GAS_LEVEL_MAX);

  const int flameRaw = analogRead(FLAME_PIN);
  const bool flameDetected = flameRaw >= FLAME_RAW_THRESHOLD;
  const bool motionDetected = digitalRead(PIR_PIN) == HIGH;

  JsonDocument doc;
  doc["schemaVersion"] = 1;
  doc["farmId"] = FARM_ID;
  doc["deviceId"] = DEVICE_ID;
  doc["source"] = DEVICE_SOURCE;
  doc["temperature"] = climate.temperature;
  doc["humidity"] = climate.humidity;
  doc["soilMoisture"] = soilMoisture;
  doc["gasLevel"] = gasLevel;
  doc["flameDetected"] = flameDetected;
  doc["motionDetected"] = motionDetected;
  doc["pumpOn"] = pumpOn;
  doc["fanOn"] = fanOn;
  doc["recordedAt"] = isoTimestamp();

  char payload[640];
  serializeJson(doc, payload, sizeof(payload));

  const String topic = topicFor("telemetry");
  if (mqttClient.connected()) {
    mqttClient.publish(topic.c_str(), payload, false);
  }

  Serial.print("[DATA] T=");
  Serial.print(climate.temperature, 1);
  Serial.print("C H=");
  Serial.print(climate.humidity, 1);
  Serial.print("% Soil=");
  Serial.print(soilMoisture);
  Serial.print("% Gas=");
  Serial.print(gasLevel);
  Serial.print(" Flame=");
  Serial.print(flameDetected ? "YES" : "NO");
  Serial.print(" Motion=");
  Serial.println(motionDetected ? "YES" : "NO");
}

void setup() {
  Serial.begin(115200);
  delay(300);

  analogReadResolution(12);
  pinMode(PIR_PIN, INPUT);
  pinMode(PUMP_PIN, OUTPUT);
  pinMode(FAN_PIN, OUTPUT);
  applyActuators();

  dht.setup(DHT_PIN, DHTesp::DHT22);

#if MQTT_INSECURE_TLS
  // Chi dung de demo tren Wokwi. ESP32 that phai xac thuc CA certificate.
  secureClient.setInsecure();
#else
  // Khi dung phan cung that, bo sung MQTT_ROOT_CA trong secrets.h va dung setCACert.
  #ifdef MQTT_ROOT_CA
    secureClient.setCACert(MQTT_ROOT_CA);
  #endif
#endif

  mqttClient.setServer(MQTT_HOST, MQTT_PORT);
  mqttClient.setCallback(onMqttMessage);
  mqttClient.setBufferSize(768);

  connectWifi();
  if (WiFi.status() == WL_CONNECTED) connectMqtt();
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) {
    static unsigned long lastWifiAttemptAt = 0;
    if (millis() - lastWifiAttemptAt > 10000) {
      lastWifiAttemptAt = millis();
      connectWifi();
    }
  }

  if (WiFi.status() == WL_CONNECTED && !mqttClient.connected() &&
      millis() - lastMqttAttemptAt > MQTT_RETRY_INTERVAL_MS) {
    connectMqtt();
  }

  mqttClient.loop();

  if (millis() - lastTelemetryAt >= TELEMETRY_INTERVAL_MS) {
    lastTelemetryAt = millis();
    publishTelemetry();
  }
}
