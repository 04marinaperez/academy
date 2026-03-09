# 📋 Estructura i Funcionament del Projecte Git Academy

## 🎯 Visió General
**Git Academy** és una aplicació d'aprenentatge interactiu per Git amb editor de codi integrat, desenvolupada amb React i Node.js.

---

## ⚡ RESUMEN RÁPIDO

### **Arquitectura**
Aplicación **cliente-servidor** con React (puerto 3000) y Express (puerto 3002).

### **Componentes Principales**

#### 🏠 **Home** (`src/home.jsx`)
Landing page moderna con hero section, features, estadísticas y navegación.

#### 📝 **Editor/LMS** (`src/editor/`)
- Vista dividida: **Monaco Editor (50%)** + **Preview iFrame (50%)**
- Edita JSX, CSS y JS en tiempo real
- Guarda cambios mediante API REST

#### 🧪 **Tests** (`src/editor/test/001/`)
Ejercicios prácticos con componentes React independientes.

### **Rutas**
```
/         → Landing page
/home     → Landing page (alternativa)
/editor   → Editor interactivo
/test/*   → Ejercicios y tutorials
```

### **Backend API** (`index.js`)
```
POST /api/test/  → Lee archivos (jsx, css, js)
PUT  /api/test/  → Guarda cambios en disco
```

### **Flujo de Trabajo**
1. Usuario accede a `/home`
2. Click "Comença ara" → navega a `/editor`
3. Edita código en Monaco Editor
4. Cambios se detectan automáticamente
5. Click "Guardar" → API PUT guarda archivos
6. iFrame recarga con nueva versión

### **Tech Stack**
- **Frontend:** React 18 + React Router + Monaco Editor + OnsenUI
- **Backend:** Express + CORS + Nodemon
- **Build:** CRACO + Webpack + Concurrently

### **Comando Principal**
```bash
npm start  # Arranca React (3000) + Express (3002) simultáneamente
```
