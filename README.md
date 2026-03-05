# API REST #1 - Rick and Morty (Primeros 10 personajes)

Actividad para practicar consumo de API REST con `fetch`, manipulación de datos y renderizado básico en HTML, con un estilo moderno inspirado en Rick and Morty.

## ✅ Requisitos
- Consumir el endpoint:
  https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10
- Botones para:
  1) Obtener lista de los 10 primeros personajes
  2) Mostrar atributos: id, name, species, image
  3) Agrupar por especie en lista ordenada
  4) Crear ficha individual de un personaje

## 🚀 Optimización (cache)
- La app hace `fetch` solo la primera vez.
- Desde la segunda vez, usa los datos guardados en memoria (variable global).

> Tip: mira la consola (F12) para ver mensajes:
> - "Llamando a la API por primera vez..."
> - "Usando datos desde caché..."

## 🎨 Estilo Moderno Rick and Morty
- Tema futurista con colores verdes (portal), amarillos y fondos oscuros.
- Fuente 'Orbitron' para un look sci-fi.
- Efectos de gradientes, sombras y animaciones sutiles.
- Bordes y botones con glow effects.

## ▶️ Cómo ejecutar
1. Abre `index.html` en el navegador
2. Presiona:
   - "Obtener 10 personajes" (carga y guarda caché)
   - "Mostrar lista" o "Agrupar" (usa caché desde la 2da vez)
   - Selecciona un personaje y presiona "Mostrar ficha"

## 🧠 Qué aprende el estudiante
- `fetch` + `await` para consumir API REST
- renderizado en DOM (crear elementos desde JS)
- agrupación usando `reduce`
- optimización con cache en memoria
- aplicación de estilos CSS modernos y temáticos