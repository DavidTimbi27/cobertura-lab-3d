# Cobertura WiFi del laboratorio · Actividades 3.2 a 4.1

Se utilizaron 525 lecturas RSSI de la campaña inicial, agrupadas en 35 posiciones con 15 lecturas por posición. El modelo predice el RSSI medio de cada posición. Los resultados de las actividades 3.2 a 3.4 se reprodujeron localmente con Python 3.12.10 y NumPy 1.26.4.

## 3.2 · Ajuste de hiperparámetros | 9–13 de diciembre

Se comparó el modelo log-distance con un modelo híbrido que añade una corrección espacial del residuo mediante un núcleo gaussiano. Se probaron 16 combinaciones de ancho del núcleo (h) (0,5, 1, 2 y 4) y regularización λ (0,01, 0,1, 1 y 10).

Para evaluar la predicción en posiciones distintas a las del entrenamiento, se reservaron sucesivamente las cinco posiciones de cada una de las siete franjas de X. En cada partición externa, el ajuste de hiperparámetros utilizó únicamente las seis franjas restantes. La combinación seleccionada para el ajuste final con las 35 posiciones fue **h = 4 y λ = 0,01**.

| Modelo | RMSE (dB) | MAE (dB) | R² |
| --- | ---: | ---: | ---: |
| Log-distance | 3,18 | 2,74 | 0,742 |
| Híbrido | 1,99 | 1,41 | 0,899 |

La corrección redujo el RMSE global en 1,19 dB. El error varió según la ubicación. Al reservar la franja X = 2 m, el RMSE híbrido fue de 0,87 dB. Al reservar X = 6 m, subió a 2,94 dB. [Búsqueda](3.2_Validacion/busqueda.csv) · [Resultados por franja](3.2_Validacion/pliegues.csv) · [Predicción frente a observación](3.2_Validacion/contraste.csv)

## 3.3 · Pipeline de visualización espacial | 12–14 de diciembre

El programa comprueba la correspondencia entre lecturas crudas y calibradas, calcula la distancia al AP y a las paredes, agrupa el RSSI por posición y ajusta los dos modelos. Después genera las predicciones en una cuadrícula y exporta la tabla, tres mapas SVG y los datos que consume el visor. Para reproducirlo desde la carpeta de cobertura en este equipo, ejecutar el siguiente comando y abrir el visor 2D.

```powershell
..\kinect-lab-scan\.venv\Scripts\python.exe reproducir.py
Invoke-Item .\index.html
```

[Programa ejecutado](3.3_Pipeline/ejecutar.py) · [Visor 2D](index.html)

## 3.4 · Mapas predictivos de cobertura | 15–17 de diciembre

Se generaron 3 321 posiciones únicas en una cuadrícula de 81 × 41 puntos, con paso de 0,10 m y receptor a 1 m de altura. Para la simulación, el AP se sitúa en el centro (X = 4 m, Y = 2 m) a 2,8 m de altura. Se recalcula el término de distancia y se conserva la corrección residual de la campaña original. Las métricas de la sección 3.2 corresponden al AP medido en la esquina.

| Mapa | Intervalo en la cuadrícula | Interpretación |
| --- | --- | --- |
| [RSSI](3.4_Mapas/RSSI.svg) | −59,55 a −34,99 dBm | Potencia recibida predicha por el híbrido. |
| [Pérdida aparente](3.4_Mapas/Perdida.svg) | 49,99 a 74,55 dB | Diferencia entre la potencia de transmisión supuesta de 15 dBm y el RSSI predicho. |
| [Varianza local](3.4_Mapas/Varianza.svg) | 1,24 a 2,36 dB² | Promedio espacial ponderado de las varianzas observadas entre repeticiones. La calibración de incertidumbre predictiva requiere evaluación adicional. |

La cuadrícula incluye el perímetro del laboratorio. Las posiciones medidas abarcan X de 1 a 7 m e Y de 0,4 a 3,6 m, de modo que las predicciones junto a los bordes implican extrapolación. [Tabla de superficies](3.4_Mapas/superficies.csv)

## 4.1 · Diseño del entorno dinámico de pruebas | 18 de diciembre

**Pregunta experimental.** ¿Cómo cambia el RSSI en una misma posición cuando se traslada un equipo dentro del laboratorio? Se propone que el cambio dependa de si el equipo intercepta el trayecto directo entre AP y receptor.

| Elemento del diseño | Especificación |
| --- | --- |
| Cambio controlado | Trasladar el equipo de 0,6 × 0,6 × 1,5 m desde la esquina mínima (1, 1,7, 0) en A hasta (4, 1,7, 0) m en B. El movimiento es de 3 m en X. |
| Condiciones comunes | Mantener los mesones, el AP, su potencia y canal, el nodo receptor, su orientación y la altura de recepción de 1 m. Registrar ocupación y material del equipo. |
| Muestreo previsto | 33 puntos comunes. Se excluyen (1, 2) y (4, 2) m por interferencia física con el equipo en alguna distribución. Dos bloques en orden A–B y B–A, con 30 lecturas por punto y condición. |
| Variable de respuesta | Diferencia del RSSI medio B menos A en cada punto y bloque. Un valor negativo indica menor potencia recibida después del traslado. |
| Control geométrico | Medir dimensiones con cinta y conservar tres marcas fijas para alinear las nubes y una cuarta para comprobar el registro. |

El entregable de 4.1 es el diseño del ensayo. El efecto del traslado queda pendiente de medición. El modelo actual usa coordenadas y distancias y produce la misma predicción para un punto fijo aunque cambie el equipo. [Protocolo experimental](4.1_Protocolo/protocolo.md) · [Plano A](1.3_Malla/plano_A.obj) · [Diseño B](4.3_Escenario/propuesta_B.obj)
