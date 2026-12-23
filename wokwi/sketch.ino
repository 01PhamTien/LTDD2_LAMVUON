#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <ArduinoJson.h>
#include <DHTesp.h>
#include <time.h>

#if __has_include("secrets.h")
#include "secrets.h"
#else
#define WIFI_SSID "Wokwi-GUEST"
#define WIFI_PASSWORD ""
#define MQTT_HOST ""
#define MQTT_PORT 8883
#define MQTT_USERNAME ""
#define MQTT_PASSWORD ""
#define MQTT_INSECURE_TLS true
#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"
#define FARM_ID "farm_01"
#define DEVICE_ID "device_01"
#define DEVICE_SOURCE "wokwi"
#endif

#ifndef WIFI_SSID
#define WIFI_SSID "Wokwi-GUEST"
#endif
#ifndef WIFI_PASSWORD
#define WIFI_PASSWORD ""
#endif
#ifndef MQTT_HOST
#define MQTT_HOST ""
#endif
#ifndef MQTT_PORT
#define MQTT_PORT 8883
#endif
#ifndef MQTT_USERNAME
#define MQTT_USERNAME ""
#endif
#ifndef MQTT_PASSWORD
#define MQTT_PASSWORD ""
#endif
#ifndef MQTT_INSECURE_TLS
#define MQTT_INSECURE_TLS true
#endif
#ifndef MQTT_TOPIC_PREFIX
#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"
#endif
#ifndef FARM_ID
#define FARM_ID "farm_01"
#endif
#ifndef DEVICE_ID
#define DEVICE_ID "device_01"
#endif
#ifndef DEVICE_SOURCE
#define DEVICE_SOURCE "wokwi"
#endif
#ifndef RELAY_ACTIVE_LOW
#define RELAY_ACTIVE_LOW false
#endif
#ifndef SOIL_DRY_RAW
#define SOIL_DRY_RAW 3000
#endif
#ifndef SOIL_WET_RAW
#define SOIL_WET_RAW 1500
#endif
#ifndef FLAME_RAW_THRESHOLD
#define FLAME_RAW_THRESHOLD 3200
#endif
#ifndef FLAME_ACTIVE_LOW
#define FLAME_ACTIVE_LOW false
#endif

// GPIO da doi chieu theo phan cung da duoc nguoi dung kiem thu.
static const int DHT_PIN = 17;       // TX2
static const int SOIL_PIN = 35;      // ADC1, input only
static const int FLAME_PIN = 33;     // ADC1
static const int PIR_PIN = 27;
static const int PUMP_PIN = 26;      // Relay dieu khien may bom
static const int FAN_PIN = 25;       // Relay dieu khien quat

static const unsigned long TELEMETRY_INTERVAL_MS = 5000;
static const unsigned long MQTT_RETRY_INTERVAL_MS = 5000;

DHTesp dht;
WiFiClientSecure secureClient;
PubSubClient mqttClient(secureClient);

bool pumpOn = false;
bool fanOn = false;
bool hasValidClimateReading = false;
float lastValidTemperature = NAN;
float lastValidHumidity = NAN;
unsigned long lastTelemetryAt = 0;
unsigned long lastMqttAttemptAt = 0;

String topicFor(const char* suffix) {
  return String(MQTT_TOPIC_PREFIX) + "/" + FARM_ID + "/" + DEVICE_ID + "/" + suffix;
}

String isoTimestamp() {
  struct tm timeInfo;
  if (!getLocalTime(&timeInfo, 100)) return "";
  char buffer[25];
  strftime(buffer, sizeof(buffer), "%Y-%m-%dT%H:%M:%S.000Z", &timeInfo);
  return String(buffer);
}

int relayLevel(bool isOn) {
  if (RELAY_ACTIVE_LOW) return isOn ? LOW : HIGH;
  return isOn ? HIGH : LOW;
}

void applyActuators() {
  digitalWrite(PUMP_PIN, relayLevel(pumpOn));
  digitalWrite(FAN_PIN, relayLevel(fanOn));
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
  const String recordedAt = isoTimestamp();
  if (recordedAt.length() > 0) doc["recordedAt"] = recordedAt;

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

  if (doc["farmId"].is<const char*>() && String(doc["farmId"].as<const char*>()) != FARM_ID) return;
  if (doc["deviceId"].is<const char*>() && String(doc["deviceId"].as<const char*>()) != DEVICE_ID) return;

  bool changed = false;
  if (doc["pumpOn"].is<bool>()) {
    pumpOn = doc["pumpOn"].as<bool>();
    changed = true;
  }
  if (doc["fanOn"].is<bool>()) {
    fanOn = doc["fanOn"].as<bool>();
    changed = true;
  }

  if (changed) {
    applyActuators();
    publishStatus();
    Serial.print("[CONTROL] Pump=");
    Serial.print(pumpOn ? "ON" : "OFF");
    Serial.print(" Fan=");
    Serial.println(fanOn ? "ON" : "OFF");
  }
}

void connectWifi() {
  Serial.print("[WiFi] Dang ket noi ");
  Serial.println(WIFI_SSID);

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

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
  lastMqttAttemptAt = millis();
  if (WiFi.status() != WL_CONNECTED) return false;

  if (strlen(MQTT_HOST) == 0 || String(MQTT_HOST).startsWith("YOUR_")) {
    Serial.println("[MQTT] Chua dien MQTT_HOST trong secrets.h.");
    return false;
  }

  const String clientId = String("smartfarm-") + DEVICE_ID + "-" +
    String((uint32_t)ESP.getEfuseMac(), HEX);
  const String statusTopic = topicFor("status");
  const char* willPayload =
    "{\"schemaVersion\":1,\"farmId\":\"" FARM_ID "\",\"deviceId\":\"" DEVICE_ID
    "\",\"source\":\"" DEVICE_SOURCE "\",\"online\":false}";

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
    Serial.println("[MQTT] Da ket noi broker.");
    const String controlTopic = topicFor("control");
    if (mqttClient.subscribe(controlTopic.c_str(), 1)) {
      Serial.print("[MQTT] Dang nghe lenh: ");
      Serial.println(controlTopic);
    } else {
      Serial.println("[MQTT] Subscribe control that bai.");
    }
    publishStatus();
  } else {
    Serial.print("[MQTT] Ket noi that bai, state=");
    Serial.println(mqttClient.state());
  }

  return connected;
}

int readSoilMoisturePercent(int soilRaw) {
  if (SOIL_DRY_RAW == SOIL_WET_RAW) {
    return constrain(map(soilRaw, 0, 4095, 100, 0), 0, 100);
  }
  return constrain(map(soilRaw, SOIL_DRY_RAW, SOIL_WET_RAW, 0, 100), 0, 100);
}

bool readFlameDetected(int flameRaw) {
  return FLAME_ACTIVE_LOW
    ? flameRaw <= FLAME_RAW_THRESHOLD
    : flameRaw >= FLAME_RAW_THRESHOLD;
}

void publishTelemetry() {
  const TempAndHumidity climate = dht.getTempAndHumidity();
  const bool climateFresh =
    !isnan(climate.temperature) && !isnan(climate.humidity);

  if (climateFresh) {
    lastValidTemperature = climate.temperature;
    lastValidHumidity = climate.humidity;
    hasValidClimateReading = true;
  } else if (!hasValidClimateReading) {
    Serial.print("[SENSOR] DHT11 chua co du lieu hop le: ");
    Serial.println(dht.getStatusString());
    return;
  } else {
    Serial.print("[SENSOR] DHT11 doc loi, dung gia tri hop le gan nhat: ");
    Serial.println(dht.getStatusString());
  }

  const float temperature = lastValidTemperature;
  const float humidity = lastValidHumidity;
  const int soilRaw = analogRead(SOIL_PIN);
  const int soilMoisture = readSoilMoisturePercent(soilRaw);
  const int flameRaw = analogRead(FLAME_PIN);
  const bool flameDetected = readFlameDetected(flameRaw);
  const bool motionDetected = digitalRead(PIR_PIN) == HIGH;

  JsonDocument doc;
  doc["schemaVersion"] = 1;
  doc["farmId"] = FARM_ID;
  doc["deviceId"] = DEVICE_ID;
  doc["source"] = DEVICE_SOURCE;
  doc["temperature"] = temperature;
  doc["humidity"] = humidity;
  doc["soilMoisture"] = soilMoisture;
  doc["flameDetected"] = flameDetected;
  doc["motionDetected"] = motionDetected;
  doc["pumpOn"] = pumpOn;
  doc["fanOn"] = fanOn;
  const String recordedAt = isoTimestamp();
  if (recordedAt.length() > 0) doc["recordedAt"] = recordedAt;

  char payload[512];
  serializeJson(doc, payload, sizeof(payload));
  const String topic = topicFor("telemetry");
  if (mqttClient.connected()) {
    if (!mqttClient.publish(topic.c_str(), payload, false)) {
      Serial.println("[MQTT] Gui telemetry that bai.");
    }
  }

  Serial.print("[DATA] T=");
  Serial.print(temperature, 1);
  Serial.print("C H=");
  Serial.print(humidity, 1);
  Serial.print("% Soil=");
  Serial.print(soilMoisture);
  Serial.print("% (raw=");
  Serial.print(soilRaw);
  Serial.print(") Flame=");
  Serial.print(flameDetected ? "YES" : "NO");
  Serial.print(" (raw=");
  Serial.print(flameRaw);
  Serial.print(") Motion=");
  Serial.print(motionDetected ? "YES" : "NO");
  Serial.print(" Pump=");
  Serial.print(pumpOn ? "ON" : "OFF");
  Serial.print(" Fan=");
  Serial.println(fanOn ? "ON" : "OFF");
}

void setup() {
  Serial.begin(115200);
  delay(300);

  analogReadResolution(12);
  pinMode(PIR_PIN, INPUT);

  // Dat relay ve OFF truoc khi bat dau chuong trinh.
  digitalWrite(PUMP_PIN, relayLevel(false));
  digitalWrite(FAN_PIN, relayLevel(false));
  pinMode(PUMP_PIN, OUTPUT);
  pinMode(FAN_PIN, OUTPUT);
  applyActuators();

  dht.setup(DHT_PIN, DHTesp::DHT11);

#if MQTT_INSECURE_TLS
  // Chi dung cho Wokwi/demo. ESP32 that can xac thuc CA certificate.
  secureClient.setInsecure();
#else
  #ifdef MQTT_ROOT_CA
    secureClient.setCACert(MQTT_ROOT_CA);
  #endif
#endif

  mqttClient.setServer(MQTT_HOST, MQTT_PORT);
  mqttClient.setCallback(onMqttMessage);
  mqttClient.setBufferSize(768);

  Serial.println();
  Serial.println("================================");
  Serial.println("SMART FARM - ESP32 DHT11");
  Serial.println("DHT11=GPIO17, Soil=GPIO35, Flame=GPIO33");
  Serial.println("PIR=GPIO27, Pump=GPIO26, Fan=GPIO25");
  Serial.print("Relay active LOW: ");
  Serial.println(RELAY_ACTIVE_LOW ? "YES" : "NO");
  Serial.println("================================");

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
