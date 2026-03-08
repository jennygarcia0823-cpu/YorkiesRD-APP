# 🐾 YorkiesRD · Club Yorkshire Terrier de República Dominicana

App móvil web para la gestión del club. Desarrollada con React.

## 📁 Estructura del proyecto

```
yorkiesrd/
├── src/
│   ├── App.jsx              ← Componente principal (todo el código)
│   ├── components/
│   │   └── Icons.jsx        ← SectionIcon, IC, PawIcon, QRCode
│   ├── data/
│   │   └── index.js         ← Todos los datos estáticos
│   ├── hooks/
│   │   └── useHeatCycle.js  ← Lógica del ciclo de celo
│   └── lib/
│       └── constants.js     ← LOGO, SFX, LIMITE_PARTOS, PAW_CANVA_URL
├── public/
│   └── images/
│       └── YORKIES.png      ← Logo del club (subir manualmente)
└── LOVABLE_PROMPT.md        ← Prompt completo para importar a Lovable
```

## 🚀 Cómo importar a Lovable

1. Abre [lovable.dev](https://lovable.dev) y crea un nuevo proyecto
2. En el chat de Lovable, pega el contenido de `LOVABLE_PROMPT.md`
3. Sube `YORKIES.png` a `/public/images/`
4. Lovable generará la app completa
5. Para continuar desde el código existente, sube `App.jsx` directamente

## 🎨 Branding

| Color | Hex | Uso |
|-------|-----|-----|
| Rojo principal | `#C0151A` | Botones, acentos |
| Rojo oscuro | `#8B0E12` | Navbar, headers |
| Azul | `#3A9BC8` | Secundario, badges |
| Dorado | `#D4A017` | Notificaciones, premium |

## 🖼️ Assets

- **Logo**: PNG transparente con círculo azul + franja roja "YORKIESRD"
- **Ícono mascota**: Huella de perro generada en Canva (design ID: `DAHDStLuqz0`)
  - Ver en Canva: https://www.canva.com/d/0_fdxUnRQA5Ka0Z
  - Re-exportar si la URL expira: PNG 500×500 fondo transparente

## 📱 Pantallas

| Screen | Descripción |
|--------|-------------|
| Splash | Pantalla de bienvenida con logo y misión |
| Login | Autenticación Google + email |
| Home | Hero + secciones + carnet + mascotas |
| Salud | Ficha médica, celo, vacunas, partos |
| Montas | Directorio de reproductores |
| Rescate | Rescates y adopciones |
| Club | Beneficios y ofertas |
| Admin | Panel de administración |
| Comercios | Afiliados con descuentos |
| Camadas | Cachorros disponibles |
| Perfil | Datos del usuario |

## ⚙️ Lógica clave

- **Ciclo de celo**: cada 6 meses, alerta urgente ≤15 días
- **Jubilación**: hembra con ≥5 partos → "Veterana Emérita"
- **Toggle Admin/Socio**: cambia el panel visible en tiempo real
- **Ofertas**: Admin las publica → aparecen en sección Club con QR

---
*v2.0 · Generado con Claude (Anthropic)*
