# Manual de Repartidores - Yupii Delivery

Un sitio web estático y responsive que presenta el manual completo para repartidores de Yupii Delivery, optimizado para GitHub Pages.

## 🚀 Características

- **Diseño moderno y profesional** con los colores corporativos de Yupii
- **Totalmente responsive** - funciona perfectamente en desktop, tablet y móvil
- **Navegación fluida** sin recarga de página
- **Diagramas interactivos** con MermaidJS
- **Accesibilidad mejorada** con soporte para lectores de pantalla
- **Optimizado para GitHub Pages**
- **Modo de impresión** amigable

## 🎨 Identidad Visual

### Colores Corporativos
- **Azul claro**: `#00AEEF` - Color principal de Yupii
- **Azul oscuro**: `#185E8D` - Color secundario
- **Negro**: `#000000` - Texto principal
- **Fondo**: Blanco con gradientes sutiles

### Tipografía
- **Fuente principal**: Poppins (Google Fonts)
- **Fallback**: Sistema de fuentes nativo

## 📁 Estructura del Proyecto

```
manual-yupii/
│
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── script.js           # JavaScript interactivo
├── /assets/
│   ├── logo.png        # Logo de Yupii (placeholder)
│   └── icons/          # Iconos adicionales
├── .github/
│   └── copilot-instructions.md
└── README.md           # Esta documentación
```

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con variables CSS y flexbox/grid
- **JavaScript ES6+** - Interactividad y navegación
- **MermaidJS** - Diagramas de flujo
- **Google Fonts** - Tipografía Poppins

## 📱 Características Responsive

### Desktop (>1024px)
- Barra lateral fija con navegación
- Contenido principal amplio
- Diagramas optimizados para pantalla grande

### Tablet y Móvil (≤1024px)
- Menú hamburguesa colapsible
- Navegación overlay
- Contenido adaptado para pantallas pequeñas
- Touch-friendly interactions

## 🧭 Navegación

El manual está organizado en 8 secciones principales:

1. **🏠 Bienvenida** - Introducción a Yupii Delivery
2. **📋 Requisitos** - Documentos, equipo y capacitación
3. **📦 Proceso de pedidos** - Flujo completo de pedidos
4. **🚚 Protocolos de entrega** - Procedimientos estándar
5. **🛡️ Seguridad y mantenimiento** - Normas de seguridad
6. **💰 Pagos y comisiones** - Estructura de pagos
7. **⭐ Buenas prácticas** - Comunicación y reconocimientos
8. **❓ Preguntas frecuentes** - FAQ común

## 🔧 Funcionalidades JavaScript

### YupiiManual (Clase principal)
- Gestión de navegación entre secciones
- Inicialización de diagramas Mermaid
- Manejo responsive del menú móvil
- Gestión de estado de la aplicación

### YupiiSearch (Búsqueda)
- Búsqueda de texto básica across secciones
- Resaltado de términos encontrados
- Filtrado de resultados

### YupiiAccessibility (Accesibilidad)
- Navegación por teclado (Alt + ↑/↓)
- Gestión de foco
- Atributos ARIA apropiados
- Anuncios para lectores de pantalla

## 📊 Diagramas Mermaid

El sitio incluye varios diagramas interactivos:

- **Flujo de estados de pedidos**
- **Estados del repartidor**
- **Protocolo de accidentes**
- **Flujo de pagos semanales**
- **Operación general de Yupii**

## 🚀 Deployment en GitHub Pages

### Pasos para publicar:

1. **Sube el proyecto a GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Yupii Manual"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/manual-yupii.git
   git push -u origin main
   ```

2. **Activa GitHub Pages**:
   - Ve a Settings → Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

3. **Accede al sitio**:
   - URL: `https://tu-usuario.github.io/manual-yupii/`

### Configuración adicional:

- **Custom domain** (opcional): Configura un dominio personalizado
- **HTTPS**: Habilitado por defecto en GitHub Pages
- **Updates**: Cualquier push a `main` actualiza automáticamente el sitio

## 🎯 Características de Rendimiento

- **Carga rápida**: CSS y JS optimizados
- **Lazy loading**: Diagramas Mermaid se cargan bajo demanda
- **Caché eficiente**: Headers apropiados para GitHub Pages
- **Minificación**: Código optimizado para producción

## 🔍 SEO y Metadatos

- Meta tags apropiados para compartir en redes sociales
- Estructura semántica HTML5
- Títulos y descripciones optimizados
- Schema markup para contenido estructurado

## 🛡️ Seguridad

- **Content Security Policy** headers
- **HTTPS** obligatorio en GitHub Pages
- **No external dependencies** inseguras
- **Sanitización** de contenido dinámico

## 🎨 Personalización

### Cambiar colores:
Edita las variables CSS en `style.css`:
```css
:root {
    --primary-blue: #00AEEF;
    --dark-blue: #185E8D;
    /* ... más variables */
}
```

### Agregar secciones:
1. Añade la sección en `index.html`
2. Agrega el enlace de navegación
3. Actualiza el JavaScript si es necesario

### Modificar diagramas:
Los diagramas Mermaid se pueden editar directamente en el HTML usando la sintaxis de Mermaid.

## 📞 Soporte

Para problemas técnicos o mejoras:
- Crea un **Issue** en GitHub
- Propón **Pull Requests** con mejoras
- Contacta al equipo de desarrollo

## 📄 Licencia

© 2025 Yupii Delivery. Todos los derechos reservados.

---

**Yupii Delivery** - Conectando negocios y personas en Ciudad Hidalgo, Michoacán.

> "Lo que se te antoje, yo pido en Yupii."
