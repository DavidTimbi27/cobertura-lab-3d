# Cobertura del laboratorio

Abrir index.html en Chrome. Mantener la carpeta tesis dentro de kinect_lab_scan para conservar el acceso al visor original. Informe.pdf corresponde a la corrida inicial. El texto de informe.html es estático y requiere revisión si cambia la muestra.

## Reproducción desde kinect_lab_scan

```powershell
.\.venv\Scripts\python.exe tesis\3.3_Pipeline\ejecutar.py
.\.venv\Scripts\python.exe tesis\2.1_LogDistance\base.py
```

Python 3.12 y NumPy 1.26.4. Se reutilizan los productos de captura en output/entregables_oe1 y output/estaciones_20261201_205150 y las dos tablas base_datos_rssi. El proceso actualiza copias, control, OBJ, ajuste, validación, mapas y datos.js. Para regenerar la adquisición y registro consultar el README superior. El script comprueba el esquema de esta campaña de 525 lecturas. Una campaña nueva requiere adaptar el formato y verificar el marco físico.

El diccionario de residuo.pkl contiene p, n, centros x, pesos w, ancho h, regularización lam, orden de variables, versión de NumPy y SHA-256 de puntos.csv. Cargar únicamente artefactos propios. La función predict devuelve base e híbrido en ese orden. El último ajuste usa los 35 puntos y las métricas externas proceden de modelos separados.

## Correspondencia con OpenProject

38 → 1.2 · 39 → 1.3 · 40 → 1.4 · 41 → 2.1 · 42 → 2.2 · 43 → 2.3 · 44 → 3.1 · 45 → 3.2 · 46 → 3.3 · 47 → 3.4 · 48 → 4.1 · 50 → 4.3.

Las mallas OBJ son propuestas. La malla PLY corresponde al escaneo parcial. El protocolo de 4.1 detalla la validación y recaptura pendientes.
