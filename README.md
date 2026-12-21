# Cobertura WiFi en un laboratorio de 8 × 4 m

[Tesis completa con malla 3D](https://github.com/DavidTimbi27/cobertura-lab-3d/releases/download/v1.0/tesis-completa.zip) ? [Informe PDF](Informe.pdf) ? [Protocolo](4.1_Protocolo/protocolo.md)

[Explorar simulación 3D](https://davidtimbi27.github.io/cobertura-lab-3d/escenario.html) · [Mapa 2D](https://davidtimbi27.github.io/cobertura-lab-3d/)

El modelo base utiliza 35 posiciones calibradas. Las pérdidas por hora y ocupación son hipótesis ilustrativas pendientes de validación en campo. Para uso local abre escenario.html en un navegador con WebGL.

![Vista del laboratorio](escena.png)

Three.js r160 · licencia MIT en LICENSE-three.txt.

## Reproducci?n

El ZIP de la versi?n v1.0 contiene las 12 actividades junto con la malla Kinect. El ZIP autom?tico de c?digo de GitHub excluye la malla. Para reproducir el an?lisis en una copia de trabajo con Python 3.12 y NumPy 1.26.4 ejecutar `python reproducir.py`. Se regeneran tablas, mapas y modelo. El informe corresponde al an?lisis inicial. La gu?a local describe el entorno de adquisici?n original.
