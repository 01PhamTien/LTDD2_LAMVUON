#pragma once

// Sao chep file nay thanh secrets.h trong Wokwi.
// Khong commit secrets.h len GitHub.

#define MQTT_HOST ""
#define MQTT_PORT 8883
#define MQTT_USERNAME ""
#define MQTT_PASSWORD ""

#define MQTT_INSECURE_TLS true
#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"
#define FARM_ID "farm_01"
#define DEVICE_ID "device_01"
#define DEVICE_SOURCE "wokwi"

// Khi dung ESP32 that:
// 1. Dat MQTT_INSECURE_TLS false.
// 2. Khai bao MQTT_ROOT_CA bang CA certificate cua broker.
// 3. Khong su dung credential demo.
