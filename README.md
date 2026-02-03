# 🍽️ Sistema de Reservas para Restaurante
## 🚀 Demo en vivo

[Ver demo](https://confirmacion-reserva.netlify.app/)

Sistema de reservas online moderno, minimalista y completamente responsive para restaurantes. Desarrollado con Vue 3, Tailwind CSS y EmailJS.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Vue](https://img.shields.io/badge/Vue-3.4.21-green.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38B2AC.svg)

---

## ✨ Características

### 🎨 Diseño
- **Minimalista y elegante**: Fondo blanco, letras negras, elementos en negro
- **Totalmente responsive**: Optimizado para móviles, tablets y desktop
- **Carrusel automático**: Muestra imágenes del restaurante con título superpuesto
- **Interfaz intuitiva**: Proceso de reserva paso a paso

### 📅 Sistema de Reservas
- **Calendario interactivo**: Selección de fecha hasta 45 días adelante
- **Horarios configurables**: 
  - Comidas: 13:00 - 15:15
  - Cenas: 20:00 - 23:15
  - Intervalos de 15 minutos
- **Selección de comensales**: De 1 a 11 personas
- **Zonas disponibles**: Terraza o Comedor Interior
- **Formulario de contacto**: Nombre y email del cliente

### 📧 Confirmación por Email
- Email automático de confirmación al cliente
- Notificación al restaurante con datos de la reserva
- Integración con EmailJS (gratuito)
- Modal de confirmación con resumen de la reserva

---

## 🚀 Demo

[Ver demo en vivo](#) _(añade el enlace cuando lo despliegues)_

---

## 📋 Requisitos Previos

- Navegador web moderno
- Cuenta gratuita en [EmailJS](https://www.emailjs.com/) (para envío de emails)
- Conexión a internet (para CDN de Tailwind, Vue y EmailJS)

---

## 🛠️ Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/sistema-reservas-restaurante.git
cd sistema-reservas-restaurante
```

### 2. Configurar EmailJS

#### 2.1. Crear Cuenta en EmailJS

1. Ve a [EmailJS](https://www.emailjs.com/)
2. Regístrate gratuitamente
3. Verifica tu email

#### 2.2. Configurar Servicio de Email

1. En EmailJS, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona tu proveedor (Gmail recomendado)
4. Copia el **Service ID** (ejemplo: `service_abc123`)

#### 2.3. Crear Plantilla para el Cliente

1. Ve a **"Email Templates"**
2. Crea una nueva plantilla con estos datos:

**Subject:**
```
✅ Confirmación de Reserva - Restaurante
```

**To Email:**
```
{{to_email}}
```

**Content:**
```
Hola {{to_name}},

¡Tu reserva ha sido confirmada! 🎉

Detalles de tu reserva:
━━━━━━━━━━━━━━━━━━━━━━
📅 Fecha: {{date}}
🕐 Hora: {{time}}
👥 Comensales: {{guests}} personas
📍 Zona: {{zone}}
🍽️ Tipo: {{meal_type}}

Te esperamos en nuestro restaurante.

Si necesitas modificar o cancelar tu reserva, por favor llama al +34 600 00 00 00.

¡Hasta pronto!

El equipo del Restaurante
```

3. Copia el **Template ID** (ejemplo: `template_xyz789`)

#### 2.4. (Opcional) Crear Plantilla para el Restaurante

Sigue las instrucciones en `CONFIGURAR_SEGUNDO_EMAIL.md`

#### 2.5. Obtener Public Key

1. Ve a **"Account"** en EmailJS
2. Copia tu **Public Key** (ejemplo: `AbCdEfGh12345678`)

### 3. Configurar el Código

Abre `reserva.html` y busca la línea **~230** (dentro de la función `checkEmailJS`):

```javascript
emailjs.init('TU_PUBLIC_KEY'); // ← Reemplazar
```

Reemplaza con tu Public Key:

```javascript
emailjs.init('AbCdEfGh12345678');
```

Luego busca la línea **~200** (dentro de `submitReservation`):

```javascript
const serviceID = 'service_noel'; // ← Reemplazar
const templateClienteID = 'template_zgd3rh8'; // ← Reemplazar
```

Reemplaza con tus IDs:

```javascript
const serviceID = 'service_abc123';
const templateClienteID = 'template_xyz789';
```

### 4. Personalizar Imágenes del Carrusel

En `reserva.html`, línea **~90**, reemplaza las URLs de las imágenes:

```javascript
carouselImages: [
    'URL_DE_TU_IMAGEN_1.jpg',
    'URL_DE_TU_IMAGEN_2.jpg',
    'URL_DE_TU_IMAGEN_3.jpg',
    'URL_DE_TU_IMAGEN_4.jpg'
]
```

### 5. Personalizar Información del Restaurante

- **Nombre del restaurante**: Busca `RESTAURANTE` en el código y cámbialo
- **Teléfono**: Busca `+34 600 00 00 00` y reemplázalo
- **Horarios**: Modifica las constantes en el código si necesitas otros horarios

---

## 🖥️ Uso

### Desarrollo Local

1. Abre `reserva.html` con Live Server (VSCode)
2. O simplemente abre el archivo en tu navegador

### Producción

Para usar en producción, se recomienda:

1. **Instalar Tailwind CSS localmente** en lugar del CDN
2. **Usar Vue en modo producción** (ya configurado)
3. **Optimizar imágenes** del carrusel
4. **Configurar dominio propio** en EmailJS

---

## 📱 Responsive Design

El sistema está optimizado para:

- 📱 **Móviles** (320px - 640px)
- 📱 **Tablets** (640px - 1024px)
- 🖥️ **Desktop** (1024px+)

---

## 🎨 Personalización

### Cambiar Colores

El diseño usa negro y blanco por defecto. Para cambiar:

1. **Negro**: Busca `bg-black` y cámbialo por `bg-[tu-color]`
2. **Hover**: Busca `hover:bg-gray-800`
3. **Bordes**: Busca `border-black`

### Cambiar Horarios

En el código JavaScript, modifica:

```javascript
// Comidas
startHour = 13;
endHour = 15;
endMinute = 15;

// Cenas
startHour = 20;
endHour = 23;
endMinute = 15;
```

### Cambiar Intervalo de Reservas

Línea ~350, modifica:

```javascript
minute += 15; // Cambia 15 por el intervalo deseado (15, 30, 60)
```

---

## 📂 Estructura del Proyecto

```
sistema-reservas-restaurante/
│
├── reserva.html                      # Archivo principal
├── README.md                         # Este archivo
├── INSTRUCCIONES_EMAILJS.md         # Guía de configuración EmailJS
├── CONFIGURAR_SEGUNDO_EMAIL.md      # Configurar email al restaurante
└── LICENSE                          # Licencia MIT
```

---

## 🔧 Tecnologías Utilizadas

- **Vue 3** - Framework JavaScript reactivo
- **Tailwind CSS** - Framework de utilidades CSS
- **EmailJS** - Servicio de envío de emails
- **JavaScript ES6+** - Lenguaje de programación
- **HTML5** - Estructura
- **CSS3** - Estilos personalizados

---

## 🐛 Solución de Problemas

### EmailJS no se carga

**Problema:** Error `emailjs is not defined`

**Solución:**
1. Verifica tu conexión a internet
2. Comprueba que el CDN de EmailJS no esté bloqueado
3. Revisa la consola del navegador (F12)

### Los emails no llegan

**Problema:** No se reciben emails de confirmación

**Solución:**
1. Verifica los IDs de EmailJS (Service ID, Template ID, Public Key)
2. Revisa la carpeta de spam
3. Comprueba que el servicio de email esté conectado en EmailJS
4. Mira la consola del navegador para errores específicos

### El calendario no funciona

**Problema:** No se puede seleccionar fechas

**Solución:**
1. Verifica que Vue se haya cargado correctamente
2. Comprueba la consola para errores de JavaScript
3. Asegúrate de que el CDN de Vue esté accesible

### Problemas de responsive

**Problema:** No se ve bien en móvil

**Solución:**
1. Verifica que Tailwind CSS se haya cargado
2. Prueba en modo incógnito (por si hay cache)
3. Comprueba el viewport meta tag en el HTML

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

---

## 👥 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📞 Contacto

**Proyecto creado por:** [Tu Nombre]

**Email:** tu-email@example.com

**GitHub:** [@tu-usuario](https://github.com/tu-usuario)

---

## 🙏 Agradecimientos

- [Vue.js](https://vuejs.org/) - Framework JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [EmailJS](https://www.emailjs.com/) - Servicio de emails
- [Unsplash](https://unsplash.com/) - Imágenes de ejemplo

---

## 📝 Changelog

### v1.0.0 (2024-02-03)
- ✨ Versión inicial
- 📅 Sistema de calendario interactivo
- 📧 Integración con EmailJS
- 📱 Diseño responsive completo
- 🎨 Interfaz minimalista

---

## 🔮 Roadmap

- [ ] Integración con base de datos
- [ ] Panel de administración
- [ ] Sistema de cancelación de reservas
- [ ] Recordatorios automáticos
- [ ] Soporte multi-idioma
- [ ] Integración con Google Calendar
- [ ] Sistema de lista de espera
- [ ] Confirmación por SMS

---

## ⭐ Dale una estrella

Si este proyecto te ha sido útil, ¡no olvides darle una estrella en GitHub! ⭐

---

**Hecho con ❤️ para restaurantes que quieren modernizar su sistema de reservas**
