<div align="center">

# 🌤️ Clima - Consulta del Clima

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![7Timer!](https://img.shields.io/badge/API-7Timer!-blue?style=for-the-badge)](http://www.7timer.info)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Una aplicación web moderna y elegante para consultar el clima de más de 50 ciudades europeas**

[Demo en vivo](#-demo) • [Características](#-características) • [Instalación](#-instalación) • [Uso](#-uso)

---

</div>

## 📖 Sobre el Proyecto

Aplicación web responsiva que permite consultar el pronóstico del clima para los próximos 7 días. Utiliza la API pública de **7Timer!** (sin necesidad de API key) y ofrece una interfaz moderna con animaciones suaves, gradientes y efectos visuales atractivos.

### 🎯 Desarrollado para

Este proyecto fue creado como parte del curso **"Build a website using API with HTML, JavaScript and JSON"** en Coursera, demostrando habilidades en:

- 🔌 Integración de APIs REST
- 🎨 Diseño UI/UX moderno y responsivo
- ⚡ JavaScript vanilla (sin frameworks)
- 📱 Mobile-first design
- ♿ Accesibilidad web

### 🌍 Funcionalidades Principales

- 🔍 **Búsqueda inteligente** con autocompletado de más de 50 ciudades europeas
- 📍 **Geolocalización** para obtener clima de tu ubicación actual
- 📅 **Pronóstico de 7 días** con temperaturas máximas y mínimas
- 🌡️ **Resumen detallado** del clima actual con iconos animados
- 💨 **Información del viento** con categorías descriptivas
- 🎨 **Diseño moderno** con gradientes, animaciones y efectos hover
- 📱 **Totalmente responsivo** - funciona en móviles, tablets y desktop
- ⚡ **Carga rápida** - sin dependencias externas
- ♿ **Accesible** - semántica HTML correcta y ARIA labels

### 🎨 Características de Diseño

- ✨ Animaciones suaves al cargar y en interacciones
- 🌊 Fondo con gradiente animado
- 🎭 Efectos hover en tarjetas y botones
- 🖼️ Iconos meteorológicos personalizados
- 📊 Visualización clara de datos climáticos
- 🌙 Paleta de colores oscura y moderna

## 📸 Capturas de Pantalla

### Desktop View
<div align="center">
<img src="https://via.placeholder.com/800x450/0a1628/60a5fa?text=Desktop+View+-+Coming+Soon" alt="Vista Desktop" width="800"/>
</div>

### Mobile View
<div align="center">
<img src="https://via.placeholder.com/375x667/0a1628/60a5fa?text=Mobile+View+-+Coming+Soon" alt="Vista Mobile" width="375"/>
</div>

## 🛠️ Tecnologías Utilizadas

| Tecnología | Descripción |
|------------|-------------|
| **HTML5** | Estructura semántica y accesible |
| **CSS3** | Animaciones, gradientes, flexbox y grid |
| **JavaScript (ES6+)** | Lógica de aplicación sin frameworks |
| **7Timer! API** | Datos meteorológicos gratuitos |
| **Git** | Control de versiones |

## 📁 Estructura del Proyecto
```
index.html
css/ master.css
js/  main.js
city_coordinates.csv
images/
```

```
clima/
├── 📄 index.html          # Estructura principal
├── 📁 css/
│   └── master.css         # Estilos, animaciones y responsive
├── 📁 js/
│   └── main.js           # Lógica, API y renderizado
├── 📁 images/            # Iconos meteorológicos (16 iconos)
│   ├── clear.png
│   ├── cloudy.png
│   ├── rain.png
│   └── ...
├── 📊 city_coordinates.csv  # 50+ ciudades con coordenadas
└── 📖 README.md
```

## 🚀 Instalación

### Prerequisitos

- Un navegador moderno (Chrome, Firefox, Safari, Edge)
- Un servidor local (cualquiera de las opciones abajo)

### Paso 1: Clonar el repositorio

```bash
git clone git@github.com:joseorteha/coursera-clima.git
cd coursera-clima
```

### Paso 2: Iniciar servidor local

**Opción A: VS Code con Live Server** ⭐ (Recomendado)

1. Instala la extensión [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
2. Clic derecho en `index.html` → **"Open with Live Server"**
3. Se abrirá automáticamente en `http://localhost:5500`

**Opción B: Python**

```bash
# Python 3
python -m http.server 5500

# Python 2
python -SimpleHTTPServer 5500
```

**Opción C: Node.js**

```bash
# Usando npx (sin instalación)
npx serve -l 5500

# O con http-server
npx http-server -p 5500
```

**Opción D: PHP**

```bash
php -S localhost:5500
```

### Paso 3: Abrir en el navegador

Visita: **http://localhost:5500**

## 🎮 Uso

### Búsqueda por Ciudad

1. **Escribe el nombre de una ciudad** en el campo de búsqueda
2. El autocompletado te sugerirá opciones (ej: "Madrid, Spain")
3. Presiona **"Buscar"** o **Enter**
4. Disfruta del clima actualizado! ☀️

### Geolocalización

1. Presiona el botón **"Usar mi ubicación"** 📍
2. Autoriza el acceso a tu ubicación
3. El clima de tu zona aparecerá automáticamente

## 🌐 API Utilizada

Esta aplicación utiliza la API pública de [**7Timer!**](http://www.7timer.info/doc.php?lang=en) (producto: civillight):

- ✅ **Gratuita** - sin necesidad de API key
- ✅ **Sin límite de requests**
- ✅ **Datos meteorológicos precisos** del modelo GFS (NOAA/NCEP)
- ✅ **Cobertura global**
- ⚠️ **HTTP only** - puede causar mixed content warnings en HTTPS

### Ejemplo de Request

```javascript
GET http://www.7timer.info/bin/civillight.php?lon=-3.703&lat=40.416&ac=0&unit=metric&output=json&tzshift=0
```

## 📝 Notas Importantes

### Mixed Content Warning

La API de 7Timer! usa HTTP. Si despliegas el sitio en HTTPS:

- **Desarrollo local**: Usa `http://localhost` (sin problemas)
- **Producción**: Considera usar un proxy o migrar a una API con HTTPS

### Ciudades Disponibles

El archivo `city_coordinates.csv` incluye más de 50 ciudades europeas. Para agregar más:

```csv
latitude,longitude,city,country
48.856,2.352,Paris,France
```

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si deseas mejorar este proyecto:

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit tus cambios: `git commit -m 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👤 Autor

**Jose Ortega**

- GitHub: [@joseorteha](https://github.com/joseorteha)
- Proyecto: [coursera-clima](https://github.com/joseorteha/coursera-clima)

## 🙏 Agradecimientos

- [7Timer!](http://www.7timer.info) por proporcionar la API gratuita
- [Coursera](https://www.coursera.org) por el curso de desarrollo web
- Iconos meteorológicos de recursos libres de [Pixabay](https://pixabay.com)

---

<div align="center">

**⭐ Si te gustó este proyecto, dale una estrella en GitHub! ⭐**

Hecho con ❤️ por [Jose Ortega](https://github.com/joseorteha)

</div>