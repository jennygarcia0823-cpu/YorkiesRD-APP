# 🐾 YorkiesRD — Prompt Maestro para Lovable
## Club Yorkshire Terrier de República Dominicana · App Móvil Web

---

## INSTRUCCIONES PARA PEGAR EN LOVABLE

Copia y pega este prompt completo al crear un nuevo proyecto en Lovable:

---

## PROMPT PARA LOVABLE ▼▼▼

Quiero que construyas una app móvil web completa llamada **YorkiesRD** para el Club de Yorkshire Terrier de República Dominicana. 

### STACK
- React + Vite + TypeScript
- CSS personalizado (NO Tailwind — la app usa CSS custom con variables)
- React Router para navegación entre pantallas

### BRANDING
```
--red: #C0151A       (rojo principal — color dominante)
--red-dark: #8B0E12  (rojo oscuro — headers, nav)
--red-light: #E8272C
--blue: #3A9BC8      (azul secundario)
--blue-dark: #2273A0
--blue-pale: #EBF6FC
--gold: #D4A017      (dorado — notificaciones, premium)
--cream: #FFF8F8     (fondo splash)
--bg: #FBFCFE        (fondo general)
Fuentes: Fredoka One (títulos) + Nunito (cuerpo) — Google Fonts
```

### LOGO
El logo es un PNG con fondo transparente ubicado en `/public/images/YORKIES.png`. Tiene un círculo azul con la silueta de un Yorkie y una franja roja con el texto "YORKIESRD". Úsalo en: splash screen (130px), login (150px), navbar (44px), hero home (90px), headers de sección (56px), carnet digital (52px), perfil (72px).

### ÍCONO DE MASCOTA
Usa una imagen PNG de huella de perro de Canva. URL: `https://export-download.canva.com/Luqz0/DAHDStLuqz0/-1/0/0001-2481979594361073557.png`
Si la URL expira, usa este SVG fallback:
```svg
<svg viewBox="0 0 100 100" fill="none">
  <path d="M50 46 C37 46 28 55 28 66 C28 78 37 86 50 86 C63 86 72 78 72 66 C72 55 63 46 50 46 Z" fill="#1a1a1a"/>
  <ellipse cx="28" cy="33" rx="9" ry="12" fill="#1a1a1a" transform="rotate(-22 28 33)"/>
  <ellipse cx="42" cy="25" rx="8.5" ry="11.5" fill="#1a1a1a" transform="rotate(-8 42 25)"/>
  <ellipse cx="58" cy="25" rx="8.5" ry="11.5" fill="#1a1a1a" transform="rotate(8 58 25)"/>
  <ellipse cx="72" cy="33" rx="9" ry="12" fill="#1a1a1a" transform="rotate(22 72 33)"/>
</svg>
```

---

### PANTALLAS Y FLUJO

#### 1. SPLASH SCREEN
- Fondo crema (#FFF8F8)
- Logo centrado 130px con drop-shadow
- Subtítulo: "República Dominicana • Est. 2018"
- Misión: "Preservando la raza, educando sobre la tenencia responsable y rescatando corazones vulnerables en República Dominicana. 🐾"
- Botón rojo redondeado: "🐾 ENTRAR AL CLUB"
- Emojis decorativos de 🦴 flotando en el fondo (8 posiciones, opacity 0.05)

#### 2. LOGIN
- Fondo degradado rojo vertical
- Logo centrado 150px
- Tarjeta blanca con: botón Google OAuth, divisor "o con email", campos email + password, botón "Iniciar Sesión"
- Link "¿No tienes cuenta? Regístrate gratis"

#### 3. NAVBAR (sticky top)
- Fondo rojo oscuro (#8B0E12), altura 62px
- Izquierda: logo 44px + "YorkiesRD" + "República Dominicana"
- Derecha: toggle Admin/Socio + campana con badge de notificaciones + avatar circular con iniciales

#### 4. BOTTOM NAV (6 tabs fijos)
- Home 🏠, Salud ❤️, Montas 💑, Rescate ❤️, Club 🛍️, Admin ⚙️
- Tab activo en rojo, inactivo en gris #A0AEC0

#### 5. HOME
**Hero section** (degradado rojo):
- Logo 90px + saludo con nombre del usuario + badge de rol (Miembro/Admin)
- Barra de estadísticas: 247 Miembros / 38 Comercios / 12 Camadas / N Rescates

**Sección Rápida** (grid 2x2):
- Montas & Cruces (2 círculos interconectados, rojo)
- Comercios (bolsa de compras, azul)
- Camadas en Venta (huella/pata, rojo)
- Rescate & Adopción (corazón con cruz, rojo oscuro)

**Carnet Digital** (card degradado rojo):
- Logo + "Club Yorkshire Terrier / República Dominicana"
- Nombre, ID de miembro, QR code SVG, vigencia

**Mis Mascotas** (lista):
- Cada mascota: ícono de huella 26px + nombre + género/edad/microchip + badge (Pedigree / Celo / Veterana)
- Toca para ir a pantalla Salud

#### 6. SALUD (Health Screen)
- Header con logo + "🏥 Salud & Perfil"
- Selector de mascotas si hay varias
- **Ficha de Salud** (card roja): logo + nombre + microchip + ID socio
- **Jubilación**: si totalLitters >= 5, mostrar card dorada "🏆 Veterana Emérita"
- **Celo**: barra de progreso con fecha próxima, alerta urgente (≤15 días) o advertencia (≤30 días)
- **Vacunas**: lista con íconos de estado (verde=al día, amarillo=pronto, rojo=vencida)
- **Partos**: contador con límite 5, botón "Registrar Parto" (deshabilitado al llegar al límite)
- **Botones**: Descargar PDF, Publicar para Monta

#### 7. MONTAS (Breeding Screen)
- Header con logo + "💑 Montas & Cruces"
- Tabs: "🐾 Machos para Monta" / "🌸 Hembras disponibles"
- Cards por perro: nombre + edad/peso + tags + descripción + badge AKC/Pedigree
- Al tocar: modal con botón "Contactar Dueño"

#### 8. RESCATE (Rescue & Adoption Screen)
- Header con logo + "❤️ Rescate & Adopción"
- Banner de alerta si hay rescates urgentes
- Tabs: Rescate / Adopción
- **Rescate**: cards con needs tags, botón "Quiero Ayudar" → modal con formulario
- **Adopción**: cards con info, botón "Me Interesa Adoptar" → modal con formulario completo

#### 9. CLUB (Benefits Screen)
- Header con logo + "🎁 Beneficios del Club"
- Lista de notificaciones/ofertas con QR codes
- Empty state si no hay ofertas activas

#### 10. ADMIN (Admin Panel)
- Header con logo + "📊 Panel de Admin"
- Grid 2x2 de métricas: Total Miembros, Total Mascotas, Hembras en Celo (auto), Jubiladas
- 4 botones de acciones rápidas de oferta
- Gestión rápida: Exportar CSV, Ver Solicitudes, Aprobar Miembros, Config

#### 11. COMERCIOS (Affiliates Screen)
- Header + lista de 5 comercios con descuentos, zona y botón "Ver Descuento"

#### 12. CAMADAS (Litters Screen)
- Header + cards de camadas con grid de cachorros
- Botón "Publicar Camada" → modal con formulario

#### 13. PERFIL (Profile Screen)
- Logo 72px + avatar circular + nombre + email + rol
- Carnet digital completo
- Lista de mascotas editables
- Botón Cerrar Sesión

---

### LÓGICA DE NEGOCIO

```javascript
// Ciclo de celo — cada 6 meses
function calcHeat(lastHeatStr) {
  const last = new Date(lastHeatStr);
  const next = new Date(last);
  next.setMonth(last.getMonth() + 6);
  const today = new Date();
  const diffDays = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
  const pct = Math.min(100, Math.round(((182 - Math.max(diffDays, 0)) / 182) * 100));
  return { date: next.toLocaleDateString("es-DO"), days: diffDays, urgent: diffDays <= 15, warning: diffDays > 15 && diffDays <= 30, pct };
}

// Jubilación
const LIMITE_PARTOS = 5;
const esJubilada = (pet) => pet.gender === "Hembra" && pet.totalLitters >= LIMITE_PARTOS;
```

### DATOS DE PRUEBA
- **Usuario**: Ana García, ana.garcia@gmail.com, initials AG, ID YRK-2025-0042
- **Mascota 1**: Lola, Hembra, 3 años, microchip 981020012345678, pedigree, lastHeat 2025-10-10, 5 partos (jubilada)
- **Mascota 2**: Toby, Macho, 2 años, tri-color, sin pedigree
- **3 machos para monta**: Max Dorado (AKC), Rey Chocolate, Duke Platinum
- **2 hembras para cruce**: Luna Bella, Princesa
- **5 comercios afiliados**: PetLand (15%), Clínica Imperial (20%), Grooming Paradise (25%), PetFood Premium (10%), FotoMascotas (30%)
- **2 camadas**: Max×Luna (4 cachorros, RD$18,000), Duke×Princesa (3 cachorros, RD$25,000)
- **2 adopciones**: Coco (macho, 1 año, castrado), Canela (hembra, 8 meses)
- **3 rescates**: Rocky (urgente, SDE), Tiny (Los Alcarrizos), Bella (Santiago)

### SOUNDS
```javascript
const SFX = {
  bark:   "https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3",
  magic:  "https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3",
  notify: "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3",
};
```
- Splash → bark al entrar
- Login → magic al autenticar
- Notificaciones → notify al publicar oferta

### EXTRAS
- Toast notifications (3 segundos, slide-down)
- Modales tipo bottom-sheet (slide-up desde abajo)
- Pattern de puntos en backgrounds de headers (radial-gradient)
- Huesos 🦴 decorativos flotantes en splash y login
- QR SVG generado programáticamente (patrón de 17x17 bits)
- Toggle Admin/Socio en navbar cambia el panel visible
- Métricas "Hembras en Celo" calculadas automáticamente en tiempo real

---

## ARCHIVO PRINCIPAL (pegar si Lovable lo pide)

El código fuente completo está en `App.jsx` adjunto. Tiene 1,182 líneas y es completamente funcional. Úsalo como base e itera desde él.

---

*Generado por Claude (Anthropic) · YorkiesRD Mobile Web App v2.0*
*Canva paw icon design ID: DAHDStLuqz0*
