# Sesión estaciones_20261201_205150

- Capturas procesadas: 21
- Registro: ICP jerárquico por estaciones
- Puntos fusionados: 2582678
- Tiempo acumulado: 16.93 s
- Intrínsecos: provisionales
- Triángulos TSDF: 4840261
- Integración TSDF mediana: 54.9 ms por captura
- RSS máximo muestreado: 2680.8 MiB
- reconstrucción por estaciones: 16.93 s

## Registro por pares

| Origen | Destino | Lazo | Aceptado | Fitness | RMSE (m) | Motivo |
| --- | --- | --- | --- | ---: | ---: | --- |
| 0 | 1 | False | True | 0.708 | 0.0272 | umbral_icp_superado |
| 0 | 2 | True | False | 0.365 | 0.0263 | fitness_o_correspondencias_insuficientes |
| 1 | 2 | False | True | 0.666 | 0.0250 | umbral_icp_superado |
| 3 | 4 | False | True | 0.699 | 0.0262 | umbral_icp_superado |
| 3 | 5 | True | False | 0.417 | 0.0277 | fitness_o_correspondencias_insuficientes |
| 4 | 5 | False | True | 0.649 | 0.0250 | umbral_icp_superado |
| 6 | 7 | False | True | 0.666 | 0.0245 | umbral_icp_superado |
| 6 | 8 | True | False | 0.379 | 0.0258 | fitness_o_correspondencias_insuficientes |
| 7 | 8 | False | True | 0.648 | 0.0238 | umbral_icp_superado |
| 9 | 10 | False | True | 0.653 | 0.0227 | umbral_icp_superado |
| 9 | 11 | True | False | 0.367 | 0.0234 | fitness_o_correspondencias_insuficientes |
| 10 | 11 | False | True | 0.608 | 0.0218 | umbral_icp_superado |
| 12 | 13 | False | True | 0.641 | 0.0227 | umbral_icp_superado |
| 12 | 14 | True | False | 0.399 | 0.0246 | fitness_o_correspondencias_insuficientes |
| 13 | 14 | False | True | 0.636 | 0.0235 | umbral_icp_superado |
| 15 | 16 | False | True | 0.640 | 0.0202 | umbral_icp_superado |
| 15 | 17 | True | False | 0.392 | 0.0226 | fitness_o_correspondencias_insuficientes |
| 16 | 17 | False | True | 0.696 | 0.0216 | umbral_icp_superado |
| 18 | 19 | False | True | 0.652 | 0.0205 | umbral_icp_superado |
| 18 | 20 | True | False | 0.444 | 0.0216 | fitness_o_correspondencias_insuficientes |
| 19 | 20 | False | True | 0.748 | 0.0196 | umbral_icp_superado |
| 0 | 1 | False | True | 0.798 | 0.0258 | umbral_icp_superado |
| 0 | 2 | True | False | 0.079 | 0.0414 | solapamiento_inicial_insuficiente |
| 0 | 3 | True | False | 0.021 | 0.0501 | solapamiento_inicial_insuficiente |
| 0 | 4 | True | False | 0.003 | 0.0507 | solapamiento_inicial_insuficiente |
| 0 | 5 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 0 | 6 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 1 | 2 | False | True | 0.716 | 0.0244 | umbral_icp_superado |
| 1 | 3 | True | False | 0.046 | 0.0482 | solapamiento_inicial_insuficiente |
| 1 | 4 | True | False | 0.005 | 0.0499 | solapamiento_inicial_insuficiente |
| 1 | 5 | True | False | 0.000 | 0.0750 | solapamiento_inicial_insuficiente |
| 1 | 6 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 2 | 3 | False | True | 0.609 | 0.0246 | umbral_icp_superado |
| 2 | 4 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 2 | 5 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 2 | 6 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 3 | 4 | False | True | 0.627 | 0.0228 | umbral_icp_superado |
| 3 | 5 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 3 | 6 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 4 | 5 | False | True | 0.576 | 0.0217 | umbral_icp_superado |
| 4 | 6 | True | False | 0.000 | — | solapamiento_inicial_insuficiente |
| 5 | 6 | False | True | 0.595 | 0.0205 | umbral_icp_superado |

Las matrices origen → destino están en `reporte.json` y `registro_pares.json`.

## Parámetros

```json
{
  "depth": {
    "min_mm": 500,
    "max_mm": 4000,
    "invalid_mm": [
      0
    ],
    "temporal_reject_mm": 60,
    "spatial_median_mm": 40,
    "edge_gradient_mm": 100
  },
  "registration": {
    "voxel_m": 0.045,
    "icp_m": 0.09,
    "color_weight": 4.0,
    "min_fitness": 0.38,
    "max_step_m": 0.9,
    "max_step_deg": 45,
    "max_rmse_m": 0.065,
    "loop_fitness": 0.55,
    "loop_correction_m": 0.35,
    "loop_correction_deg": 20,
    "edge_min_initial_overlap": 0.12,
    "edge_fine_m": 0.055,
    "edge_max_rmse_m": 0.04,
    "edge_loop_preference": 0.5,
    "edge_prune_threshold": 0.25
  },
  "stations": {
    "warn_translation_m": 0.15,
    "warn_rotation_deg": 10
  },
  "tsdf": {
    "voxel_length": 0.005,
    "sdf_trunc": 0.02,
    "depth_trunc": 3.25,
    "depth_scale": 1000.0
  }
}
```
