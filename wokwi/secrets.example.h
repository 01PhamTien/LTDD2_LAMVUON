#pragma once

// Sao chep file nay thanh secrets.h trong Wokwi.
// Khong commit secrets.h len GitHub.

// Wokwi dung Wokwi-GUEST. ESP32 that: dien ten Wi-Fi va mat khau cua ban.
#define WIFI_SSID "Wokwi-GUEST"
#define WIFI_PASSWORD ""

#define MQTT_HOST ""
#define MQTT_PORT 8883
#define MQTT_USERNAME ""
#define MQTT_PASSWORD ""

// true chi dung cho Wokwi/demo.
// ESP32 that: dat false va khai bao MQTT_ROOT_CA bang CA certificate cua broker.
#define MQTT_INSECURE_TLS true
// #define MQTT_ROOT_CA "-----BEGIN CERTIFICATE-----\\n...\\n-----END CERTIFICATE-----"

#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"
#define FARM_ID "farm_01"
#define DEVICE_ID "device_01"
#define DEVICE_SOURCE "wokwi" // Doi thanh "esp32" khi nap len board that.

// Wokwi dung LED nen relay active HIGH (false).
// Relay co khi tren phan cung da kiem thu kich LOW: doi thanh true trong secrets.h
// rieng cua ESP32 that. Khong commit secrets.h len GitHub.
#define RELAY_ACTIVE_LOW false

// Gia tri kho/uat tham khao. Phai hieu chuan lai theo cam bien dat that.
#define SOIL_DRY_RAW 3000
#define SOIL_WET_RAW 1500

// Cam bien lua AO can doc raw khi binh thuong va khi co lua de chon nguong/polarity.
#define FLAME_RAW_THRESHOLD 3200
#define FLAME_ACTIVE_LOW false

// Khi dung ESP32 that:
// 1. Doi WIFI_SSID/WIFI_PASSWORD va DEVICE_SOURCE="esp32".
// 2. Dat MQTT_INSECURE_TLS false va them MQTT_ROOT_CA.
// 3. Kiem tra RELAY_ACTIVE_LOW theo module relay.
// 4. Hieu chuan SOIL_DRY_RAW, SOIL_WET_RAW va FLAME_RAW_THRESHOLD.
