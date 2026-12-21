#include <WiFi.h>

// Configure one fixed antenna position and a new session ID per run.
constexpr char SESSION[] = "";
constexpr char NODE[] = "esp32_rx_01";
constexpr char TARGET_BSSID[] = "";
constexpr double TX[] = {NAN, NAN, NAN};
constexpr double RX[] = {NAN, NAN, NAN};
constexpr unsigned long SAMPLE_COUNT = 30;
unsigned long sample = 0;
bool ready = false;

void setup() {
    Serial.begin(115200);
    ready = SESSION[0] && strlen(TARGET_BSSID) == 17 &&
            isfinite(TX[0]) && isfinite(TX[1]) && isfinite(TX[2]) &&
            isfinite(RX[0]) && isfinite(RX[1]) && isfinite(RX[2]);
    if (!ready) {
        Serial.println("# Configure SESSION, TARGET_BSSID, TX and RX.");
        return;
    }
    WiFi.mode(WIFI_STA);
    WiFi.disconnect();
    Serial.println("sesion,nodo_rx,bssid,canal,muestra,tiempo_ms,tx_x_m,tx_y_m,tx_z_m,rx_x_m,rx_y_m,rx_z_m,rssi_dbm");
}

void loop() {
    if (!ready || sample >= SAMPLE_COUNT) {
        delay(1000);
        return;
    }
    const int count = WiFi.scanNetworks(false, false, true);
    for (int i = 0; i < count; ++i) {
        const String bssid = WiFi.BSSIDstr(i);
        const int rssi = WiFi.RSSI(i);
        if (!bssid.equalsIgnoreCase(TARGET_BSSID) || rssi >= 0) {
            continue;
        }
        Serial.printf("%s,%s,%s,%d,%lu,%lu,%.4f,%.4f,%.4f,%.4f,%.4f,%.4f,%d\n",
                      SESSION, NODE, bssid.c_str(), int(WiFi.channel(i)), ++sample, millis(),
                      TX[0], TX[1], TX[2], RX[0], RX[1], RX[2], rssi);
        break;
    }
    WiFi.scanDelete();
    delay(1000);
}
