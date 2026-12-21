# OE3 · Ensayo pareado de redistribución

David Timbi · Actividades 4.1 y 4.3 · Diseño experimental pendiente de ejecución

## Preparación

Marcar el origen en la esquina bajo el AP, X a lo largo de 8 m, Y a lo ancho de 4 m y Z vertical. Confirmar con cinta tres veces cada dimensión entre caras interiores, registrar extremos y mediana en data/cinta_plantilla.csv. Medir también altura del techo, esquinas de mesones y altura real de antenas. Registrar diferencias respecto del plano antes de usarlo.

El diseño A sitúa dos mesones de 2 × 0,8 × 0,75 m con esquinas mínimas en (1, 0,5, 0) y (5, 2,7, 0). Colocar un equipo de 0,6 × 0,6 × 1,5 m en (1, 1,7, 0). En B trasladarlo a (4, 1,7, 0) conservando su orientación. Verificar espacio libre. Puntos (1, 2) y (4, 2) coinciden con el equipo en alguna condición. Excluir ambos de las dos campañas y comprobar el acceso a los otros 33 sin mover los mesones.

## Adquisición y contraste

1. Registrar fecha, operador, ocupación, materiales, potencia, canal y BSSID. Fijar AP en (0, 0, 2,8) m si es viable. Usar igual nodo, orientación y altura de antena de 1 m en ambas condiciones.
2. Para cada posición de puntos.csv admitida, configurar SESSION única por condición, réplica y punto, NODE, TARGET_BSSID y TX/RX en rssi_esp32.ino. Compilar para la placa, guardar salida serie a 115200 baudios con cabecera de data/rssi_plantilla.csv una sola vez. Verificar 30 filas válidas por posición, canal estable y ausencia de claves repetidas. Documentar faltantes. Alternar A–B y B–A en dos bloques.
3. En cada distribución capturar RGB-D por estaciones con 60–70 % de solape y cierre al origen. Seguir la sección de estaciones del README del proyecto con nombres de sesión distintos. Conservar tres marcas fijas no colineales para registro rígido y una cuarta de control. Exportar mallas y transformaciones independientes. Verificar el desplazamiento de 3 m y el error de cada dimensión frente a cinta (máximo 0,05 m). Repetir capturas incompletas.
4. Reservar B para prueba. Comparar medias B menos A por punto y bloque, dispersión, MAE y RMSE frente a la predicción congelada. Analizar por separado posiciones con línea de vista interceptada. El modelo actual no codifica el equipo. Para actualizarlo incorporar intersecciones de rayos con las mallas verificadas y reservar una sesión independiente para comprobar la mejora. Conservar las mallas medidas separadas de los OBJ de diseño.
