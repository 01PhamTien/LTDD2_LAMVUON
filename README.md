# Smart Farm - LTDD2_LAMVUON

Du an ung dung di dong quan ly nong trai thong minh, phat trien theo huong Simulation First - Hardware Ready.

## Trang thai repository

Repository hien tai duoc khoi tao moi. Phien ban dau tien tap trung vao tang IoT simulation va MQTT contract de co the thay Wokwi bang ESP32 that ma khong doi Backend/App.

## Kien truc

```text
Wokwi ESP32 simulator  ---- MQTT ----> HiveMQ Cloud
                                          |
                                          v
                                   Node.js Backend
                                   - MQTT subscriber
                                   - REST API
                                   - Rule engine
                                   - Mock data simulator
                                          |
                                  REST / WebSocket (later)
                                          |
                                          v
                                    React Native App
```

## MQTT contract

- `smartfarm/farm_01/device_01/telemetry`
- `smartfarm/farm_01/device_01/alerts`
- `smartfarm/farm_01/device_01/status`
- `smartfarm/farm_01/device_01/control`

Telemetry JSON:

```json
{
  "schemaVersion": 1,
  "farmId": "farm_01",
  "deviceId": "device_01",
  "source": "wokwi",
  "temperature": 28.5,
  "humidity": 65,
  "soilMoisture": 42,
  "gasLevel": 120,
  "flameDetected": false,
  "motionDetected": false,
  "pumpOn": false,
  "fanOn": false,
  "recordedAt": "2026-12-01T07:00:00.000Z"
}
```

Khi thay bang ESP32 that, giu nguyen topic va schema; chi thay `source` thanh `esp32`.

## Chay backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Mac dinh backend chay che do local va mo API tai `http://localhost:3000`. MQTT chi duoc ket noi khi cau hinh `MQTT_URL`.

## Mo phong khong can phan cung

```bash
cd backend
npm run simulate
```

Simulator gui telemetry theo MQTT neu co `MQTT_URL`; neu khong co, no gui truc tiep vao rule engine cua backend qua HTTP. Xem `backend/README.md`.

## Wokwi

Mo thu muc `wokwi/` va dua `diagram.json` + `sketch.ino` vao mot project ESP32 tren https://wokwi.com/. Cau hinh MQTT host/username/password trong Secret Manager cua Wokwi (khong commit thong tin that).

## Bao mat

Khong commit `.env`, token Firebase, MQTT password hoac private key. Chi su dung credential test trong moi truong phat trien.