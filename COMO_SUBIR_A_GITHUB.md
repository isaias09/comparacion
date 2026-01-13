# Cómo Subir el Proyecto a GitHub

## Opción 1: Desde v0 (Más Fácil) ✨

### Conectar GitHub con v0
1. En v0, abre el **sidebar izquierdo** (icono de tres líneas)
2. Ve a **Settings** (Configuración)
3. Busca la sección **GitHub repository connection**
4. Haz clic en **Connect GitHub**
5. Autoriza v0 para acceder a tu cuenta de GitHub
6. Selecciona o crea un nuevo repositorio
7. El proyecto se sincronizará automáticamente

**Ventajas:**
- No necesitas instalar nada
- Sincronización automática
- Un solo clic

---

## Opción 2: Descarga Manual y Git (Tradicional)

### Paso 1: Descargar el Proyecto

1. En v0, haz clic en los **tres puntos (...)** en la esquina superior derecha del bloque de código
2. Selecciona **"Download ZIP"**
3. Guarda el archivo en tu computadora
4. Extrae el contenido del ZIP a una carpeta

### Paso 2: Instalar Git (si no lo tienes)

**Windows:**
```bash
# Descarga desde: https://git-scm.com/download/win
# Ejecuta el instalador y sigue los pasos
```

**Mac:**
```bash
# Abre Terminal y ejecuta:
xcode-select --install
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install git
```

**Verificar instalación:**
```bash
git --version
# Debe mostrar: git version 2.x.x
```

### Paso 3: Configurar Git (Primera vez)

```bash
# Configura tu nombre
git config --global user.name "Tu Nombre"

# Configura tu email (el mismo de GitHub)
git config --global user.email "tu@email.com"
```

### Paso 4: Crear Repositorio en GitHub

1. Ve a https://github.com
2. Haz clic en el botón **"+"** arriba a la derecha
3. Selecciona **"New repository"**
4. Completa:
   - **Repository name:** `web-project-comparison`
   - **Description:** "Comparación educativa: Landing pages con buenas y malas prácticas"
   - **Visibility:** Public o Private (tu elección)
   - **NO marques** "Initialize with README" (ya tienes uno)
5. Haz clic en **"Create repository"**

### Paso 5: Subir el Proyecto

Abre la terminal/consola en la carpeta de tu proyecto y ejecuta:

```bash
# 1. Inicializa Git en tu proyecto
git init

# 2. Agrega todos los archivos
git add .

# 3. Crea el primer commit
git commit -m "Initial commit: Proyecto de comparación web"

# 4. Conecta con tu repositorio de GitHub
# Reemplaza USERNAME con tu usuario de GitHub
git remote add origin https://github.com/USERNAME/web-project-comparison.git

# 5. Sube los archivos
git push -u origin main
```

**Si te pide usuario y contraseña:**
- **Usuario:** Tu nombre de usuario de GitHub
- **Contraseña:** Usa un **Personal Access Token** (no tu contraseña de GitHub)

### Paso 6: Crear Personal Access Token (si es necesario)

1. Ve a GitHub.com → Settings → Developer settings
2. Click en **Personal access tokens** → **Tokens (classic)**
3. Click **Generate new token (classic)**
4. Dale un nombre: "v0 project upload"
5. Marca el checkbox **repo** (todos los permisos de repositorio)
6. Click **Generate token**
7. **COPIA EL TOKEN** (no lo podrás ver de nuevo)
8. Usa este token como contraseña cuando Git te lo pida

---

## Errores Comunes y Soluciones

### Error: "remote origin already exists"
```bash
# Solución: Elimina y vuelve a agregar
git remote remove origin
git remote add origin https://github.com/USERNAME/web-project-comparison.git
```

### Error: "failed to push some refs"
```bash
# Solución: Sincroniza primero con el repositorio remoto
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Error: "main branch doesn't exist"
```bash
# Solución: Cambia el nombre de la rama
git branch -M main
git push -u origin main
```

### Error: "Permission denied"
```bash
# Solución: Verifica tu autenticación
# Usa un Personal Access Token en lugar de contraseña
```

### Error: ".git folder not found"
```bash
# Solución: Asegúrate de estar en la carpeta correcta
cd ruta/a/tu/proyecto
git init
```

---

## Actualizar el Proyecto (después del primer push)

Cada vez que hagas cambios en v0 y quieras actualizarlos en GitHub:

```bash
# 1. Descarga el ZIP actualizado desde v0
# 2. Reemplaza los archivos en tu carpeta local
# 3. En la terminal:

git add .
git commit -m "Descripción de los cambios realizados"
git push
```

---

## Verificar que se Subió Correctamente

1. Ve a `https://github.com/USERNAME/web-project-comparison`
2. Deberías ver todos tus archivos
3. El README.md se mostrará automáticamente en la página principal

---

## Opción 3: Usar GitHub Desktop (Interfaz Gráfica)

Si prefieres no usar la terminal:

1. Descarga **GitHub Desktop**: https://desktop.github.com
2. Instala y abre la aplicación
3. Inicia sesión con tu cuenta de GitHub
4. Click en **"Add"** → **"Add Existing Repository"**
5. Selecciona la carpeta de tu proyecto
6. Click en **"Publish repository"**
7. Confirma el nombre y visibilidad
8. ¡Listo!

**Para actualizar:**
1. Haz cambios en los archivos
2. GitHub Desktop los detectará automáticamente
3. Escribe un mensaje de commit
4. Click en **"Commit to main"**
5. Click en **"Push origin"**

---

## Deploy Automático en Vercel (Bonus)

Una vez que tu código esté en GitHub:

1. Ve a https://vercel.com
2. Inicia sesión con GitHub
3. Click en **"Add New Project"**
4. Selecciona tu repositorio `web-project-comparison`
5. Click en **"Deploy"**
6. ¡Tu proyecto estará en línea en segundos!

**URL de ejemplo:** `https://web-project-comparison.vercel.app`

---

## Recursos Adicionales

- **Documentación Git:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com
- **Git Cheat Sheet:** https://education.github.com/git-cheat-sheet-education.pdf
- **Vercel Docs:** https://vercel.com/docs

---

## Resumen Rápido

**Método más fácil:** Usa la integración de GitHub en v0 (Settings → GitHub connection)

**Método tradicional:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

**¿Problemas?** Revisa la sección "Errores Comunes y Soluciones" arriba.
