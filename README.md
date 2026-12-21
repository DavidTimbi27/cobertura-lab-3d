# Cobertura WiFi en un laboratorio de 8 × 4 m

[Tesis completa con malla 3D](https://github.com/DavidTimbi27/cobertura-lab-3d/releases/download/v1.0/tesis-completa.zip) ? [Informe PDF](Informe.pdf) ? [Protocolo](4.1_Protocolo/protocolo.md)

[Explorar simulación 3D](https://davidtimbi27.github.io/cobertura-lab-3d/escenario.html) · [Mapa 2D](https://davidtimbi27.github.io/cobertura-lab-3d/)

El modelo base utiliza 35 posiciones calibradas. Las pérdidas por hora y ocupación son hipótesis ilustrativas pendientes de validación en campo. Para uso local abre escenario.html en un navegador con WebGL.

![Vista del laboratorio](escena.png)

Three.js r160 · licencia MIT en LICENSE-three.txt.

## Reproducci?n

El ZIP de la versi?n v1.0 contiene las 12 actividades junto con la malla Kinect. El ZIP autom?tico de c?digo de GitHub excluye la malla. Para reproducir el an?lisis en una copia de trabajo con Python 3.12 y NumPy 1.26.4 ejecutar `python reproducir.py`. Se regeneran tablas, mapas y modelo. El informe corresponde al an?lisis inicial. La gu?a local describe el entorno de adquisici?n original.

## Actividades 3.2 a 4.1

[Informe de resultados y diseño experimental](Actividades-3.2-a-4.1.md)

- [3.2 · Ajuste de hiperparámetros](3.2_Validacion/)
- [3.3 · Visualización espacial](3.3_Pipeline/)
- [3.4 · Mapas predictivos de cobertura](3.4_Mapas/)
- [4.1 · Diseño del entorno dinámico de pruebas](4.1_Protocolo/)
