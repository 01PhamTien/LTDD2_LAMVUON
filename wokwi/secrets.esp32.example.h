#pragma once

// Tao file nay thanh secrets.h rieng cho ESP32 that.
// KHONG commit secrets.h len GitHub.

#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

#define MQTT_HOST "YOUR_HIVEMQ_HOST"
#define MQTT_PORT 8883
#define MQTT_USERNAME "YOUR_HIVEMQ_USERNAME"
#define MQTT_PASSWORD "YOUR_HIVEMQ_PASSWORD"

// ESP32 that phai xac thuc TLS bang CA certificate cua broker.
// Khong dung setInsecure tren mang van hanh.
#define MQTT_INSECURE_TLS false
// Dan CA certificate PEM do HiveMQ/CA cung cap vao macro nay.
// Vi du:
// #define MQTT_ROOT_CA R"EOF(
// -----BEGIN CERTIFICATE-----
// ... CA certificate ...
// -----END CERTIFICATE-----
// )EOF"

#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"
#define FARM_ID "farm_01"
#define DEVICE_ID "device_01"
#define DEVICE_SOURCE "esp32"

// Relay co khi da duoc nguoi dung thu nghiem kich muc LOW.
#define RELAY_ACTIVE_LOW true

// Gia tri khoi dau; phai hieu chuan lai theo ADC cua cam bien dat that.
#define SOIL_DRY_RAW 3000
#define SOIL_WET_RAW 1500

// Chua chot chieu kich va nguong cam bien lua bang so do day du.
#define FLAME_RAW_THRESHOLD 3200
#define FLAME_ACTIVE_LOW false
