# Tienda FIS — CRUD de productos con React + Firebase

Proyecto didáctico para **Fundamentos de Sistemas de Información (EPN)**.
Es una aplicación web de una sola página con:

- **Landing page pública**: cualquier visitante ve el catálogo de productos.
- **Inicio de sesión / registro** con Firebase Authentication.
- **Panel CRUD** (crear, leer, actualizar, eliminar productos) visible solo para usuarios con rol `admin`.
- **Perfiles de usuario** guardados en Firestore (sin contraseña), listos para una futura página de perfil.
- **Detalle de producto**: al pulsar una tarjeta se abre una ventana modal con la imagen grande, toda la información y el botón «Agregar al carrito».
- **Carrito de compras** guardado en Firestore por usuario: agregar con «+», sumar/restar unidades, quitar, total y control de inventario con notificaciones.

| Capa | Tecnología | ¿Para qué? |
|------|------------|-----------|
| Frontend | [Vite](https://vite.dev) + React + TypeScript | Construir la interfaz |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com) | Clases utilitarias de CSS |
| Autenticación | Firebase Authentication | Registro e inicio de sesión |
| Base de datos | Cloud Firestore (NoSQL) | Productos y perfiles de usuario |

---

## 1. Requisitos

- [Node.js](https://nodejs.org) 20 o superior (`node -v`).
- Una cuenta de Google para entrar a la [consola de Firebase](https://console.firebase.google.com).

## 2. Configurar Firebase (una sola vez)

1. **Crear el proyecto**: en la consola de Firebase → *Agregar proyecto*.
2. **Registrar una app web**: *Configuración del proyecto* (engranaje) → *Tus apps* → ícono `</>`. Copia el objeto `firebaseConfig`.
3. **Activar Authentication**: *Compilación → Authentication → Comenzar → Método de acceso* → habilitar **Correo electrónico/contraseña**.
4. **Crear Firestore**: *Compilación → Firestore Database → Crear base de datos* (modo producción, región cercana, p. ej. `southamerica-east1`).
5. **Publicar las reglas de seguridad**: *Firestore → Reglas* → pega el contenido de [`firestore.rules`](firestore.rules) → **Publicar**.

## 3. Ejecutar el proyecto

```powershell
npm install
```

```powershell
Copy-Item .env.example .env.local
```

Abre `.env.local` y pega los valores de `firebaseConfig`. Luego:

```powershell
npm run dev
```

Abre <http://localhost:5173>.

## 4. Crear el primer administrador

Por seguridad, **nadie puede registrarse como admin desde la página**:

1. Regístrate en la app (botón *Iniciar sesión → Regístrate*). Se crea tu documento en `users/{uid}` con `role: "cliente"`.
2. En la consola: *Firestore → colección `users`* → abre tu documento → cambia `role` a `admin`.
3. Vuelve a la app: **sin recargar**, aparece el panel *Gestión de productos* (el perfil se escucha en tiempo real con `onSnapshot`).
4. Si la colección está vacía, usa **Cargar productos de ejemplo**.

---

## 5. Estructura del proyecto (Diseño Atómico)

El **Diseño Atómico** (Brad Frost) organiza la interfaz como la química: piezas pequeñas se combinan para formar piezas mayores.

```
Átomos  →  Moléculas  →  Organismos  →  Plantillas  →  Páginas
Button     FormField     ProductForm     MainTemplate    HomePage
Input      ProductCard   Navbar
Label      Modal         AdminPanel
```

```
src/
├── components/
│   ├── atoms/        Piezas mínimas: Button, IconButton, íconos (Plus, Minus, Cart,
│   │                 Trash, Close), Input, Select, Textarea, Label, Badge, Alert,
│   │                 Spinner, StockBadge, ProductImage, Logo
│   ├── molecules/    Combinaciones simples: FormField, SearchBar, CategoryFilter,
│   │                 ProductCard, Modal, ConfirmDialog, StatCard, CartButton,
│   │                 CartItemRow, Toast
│   ├── organisms/    Secciones completas: Navbar, HeroSection, ProductCatalog,
│   │                 AuthForm, ProductForm, ProductTable, AdminPanel, CartSidebar,
│   │                 ProductDetail, Footer
│   └── templates/    Esqueleto de página: MainTemplate (header / main / footer)
├── pages/            HomePage (landing + CRUD), SetupPage (falta .env.local)
├── config/           firebase.ts → inicializa Firebase (auth y db)
├── services/         Acceso a datos: authService, userService, productService, cartService
├── context/          AuthProvider (sesión) y ToastProvider (notificaciones)
├── hooks/            useAuth, useProducts, useCart, useToast → lógica reutilizable
├── types/            Interfaces TypeScript: Product, UserProfile, CartItem, CartLine
├── constants/        Categorías de productos
├── data/             Productos de ejemplo
└── utils/            cn (clases), formatPrice, mensajes de error en español
```

### Flujo de datos

```
 Componente (UI)  ──llama──▶  Service  ──SDK──▶  Firebase (Auth / Firestore)
       ▲                                              │
       └──────── hook (useProducts / useAuth) ◀── onSnapshot (tiempo real)
```

Los componentes **nunca** importan Firestore directamente: usan los *services*. Así la lógica de datos queda en un solo lugar.

---

## 6. Modelo de datos en Firestore (NoSQL)

```
products/ (colección)
  └── {idAutomático} (documento)
        name: "Laptop Ultrabook 14\""
        description: "..."
        price: 899.99
        stock: 12
        category: "Tecnología"
        imageUrl: "https://..."
        createdAt: Timestamp
        updatedAt: Timestamp

users/ (colección)
  └── {uid}  ← mismo id que Firebase Authentication
        uid, email, displayName
        role: "cliente" | "admin"
        createdAt, lastLoginAt: Timestamp
        └── cart/ (SUBcolección: el carrito de ese usuario)
              └── {productId}  ← id = id del producto (no se repite)
                    productId, name, price, imageUrl  ← copia del producto
                    quantity: 2
                    addedAt, updatedAt: Timestamp
```

> **Subcolecciones y desnormalización.** En SQL el carrito sería una tabla `cart_items(user_id, product_id, quantity)` con llaves foráneas y un `JOIN` con `products`. En Firestore la relación con el usuario la da la **ruta** (`users/{uid}/cart`) y copiamos nombre/precio del producto porque no existen los `JOIN`. La app une el carrito con el catálogo actual en el navegador (`useCart`) para usar precios y stock al día.

### SQL vs. NoSQL (Firestore)

| Concepto | SQL (relacional) | Firestore (documental) |
|----------|------------------|------------------------|
| Contenedor | Tabla | Colección |
| Registro | Fila | Documento (tipo JSON) |
| Estructura | Esquema fijo (`CREATE TABLE`) | Flexible: cada documento puede tener campos distintos |
| Clave primaria | Columna `id` | Id del documento |
| Insertar | `INSERT INTO products ...` | `addDoc(collection(db,'products'), {...})` |
| Consultar | `SELECT * FROM products ORDER BY createdAt DESC` | `query(productsRef, orderBy('createdAt','desc'))` |
| Actualizar | `UPDATE products SET ... WHERE id=?` | `updateDoc(doc(db,'products',id), {...})` |
| Eliminar | `DELETE FROM products WHERE id=?` | `deleteDoc(doc(db,'products',id))` |
| Relaciones | `JOIN` entre tablas | No hay JOIN: se duplican datos o se usan ids de referencia |
| Tiempo real | Requiere programarlo | `onSnapshot` notifica cada cambio |
| Seguridad | Usuarios/permisos del motor + backend | Reglas de seguridad (`firestore.rules`) |

> **¿Y la contraseña?** No se guarda en `users`. Firebase Authentication la almacena cifrada en sus servidores; nosotros solo guardamos datos de perfil.

---

## 7. Seguridad: ¿por qué hay reglas si el panel ya está oculto?

Ocultar el panel con `{isAdmin && <AdminPanel />}` es solo **experiencia de usuario**. Cualquiera puede abrir las herramientas del navegador y llamar a Firestore. Las **reglas** (`firestore.rules`) se ejecutan en el servidor y garantizan que:

- Todos pueden **leer** productos.
- Solo `admin` puede **crear, editar o eliminar** productos (y con datos válidos).
- Cada usuario solo puede leer/editar **su** perfil y **no puede cambiar su rol**.
- El carrito (`users/{uid}/cart`) es privado y el servidor **rechaza cantidades mayores al stock** del producto (se puede reducir siempre).

## 8. Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Verifica tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de `dist/` |
| `npm run lint` | Revisa el código con Oxlint |

## 9. Ideas para extender (tareas sugeridas)

- Página **Mi perfil** que lea y edite `users/{uid}` (ya existe `getUserProfile`).
- Paginación del catálogo con `limit()` y `startAfter()`.
- Implementar **Ir a pagar**: crear un pedido en `orders` y descontar stock con una transacción (`runTransaction`).
- Inicio de sesión con Google (`GoogleAuthProvider`).
- Publicar el sitio con Firebase Hosting (`firebase deploy`), ya configurado en `firebase.json`.
