import numpy as np

def ajustar(distancia_m, rssi_dbm):
    """Mínimos cuadrados con d0 = 1 m."""
    d = np.asarray(distancia_m)
    if np.any(d <= 0) or np.ptp(d) == 0:
        raise ValueError("Se requieren distancias positivas distintas")
    return np.linalg.lstsq(np.column_stack((np.ones(len(d)), -10*np.log10(d))), rssi_dbm, rcond=None)[0]

if __name__ == "__main__":
    from pathlib import Path
    a = np.genfromtxt(Path(__file__).resolve().parents[1]/"2.3_Matriz/puntos.csv", delimiter=",", names=True)
    print("P1m (dBm), n =", ajustar(a["d_m"], a["media_dbm"]))

