# Regalo Navideño *Hora de Aventura* para Caro

Página web interactiva + carta navideña doblada con código QR para revelar la suscripción anual de Max (HBO Max) para **Caro** (con temática navideña de *Hora de Aventura*: Dulce Princesa & Marceline — Caro & Ruby), firmada por **Rogelio**.

## Archivos del proyecto

| Archivo | ¿Se sube a GitHub? | Función |
| :--- | :---: | :--- |
| `index.html`, `styles.css`, `app.js`, `.nojekyll` | Sí | La página pública en GitHub Pages (solo contiene datos cifrados y `noindex`). |
| `generador.html` | **No** (ignorado en `.gitignore`) | Herramienta local para cifrar el correo y contraseña y crear el enlace secreto del QR. |
| `carta.html` | **No** (ignorado en `.gitignore`) | Carta doblada tamaño Carta (8.5" × 11") lista para imprimir con el QR. |

---

## Paso a paso para publicarlo e imprimir la carta

### 1. Crear el repositorio en GitHub y activar GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `regalo-caro`).
2. En tu terminal, dentro de esta carpeta (`regalo-caro`), ejecuta:
   ```bash
   git init
   git add .
   git commit -m "feat: pagina navidena hora de aventura para Caro"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/regalo-caro.git
   git push -u origin main
   ```
   *(El archivo `.gitignore` asegura que `generador.html` y `carta.html` nunca se suban).*
3. En GitHub, ve a **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)`** y guarda.
4. En ~1 minuto tendrás tu URL lista: `https://TU-USUARIO.github.io/regalo-caro/`.

### 2. Cifrar las credenciales de Max localmente
1. Inicia un servidor local temporal en esta carpeta para abrir el generador:
   ```bash
   python3 -m http.server 8080
   ```
2. Abre en tu navegador: `http://localhost:8080/generador.html`.
3. Escribe:
   - Tu URL de GitHub Pages (`https://TU-USUARIO.github.io/regalo-caro/`).
   - El correo y la contraseña de la cuenta de Max que creaste para Caro.
4. Haz clic en **"Cifrar credenciales y generar enlace para el QR"**.
5. Copia el bloque `const GIFT_CONFIG = { ... };` y reemplázalo al inicio de `app.js`.

### 3. Subir el bloque cifrado a GitHub Pages
```bash
git add app.js
git commit -m "chore: agregar regalo cifrado"
git push
```

### 4. Imprimir la carta doblada con el QR
1. Desde `generador.html`, haz clic en **"Abrir Carta Imprimible con este QR →"** (abrirá `carta.html` con el QR ya listo).
2. *(Opcional)* Puedes hacer clic directamente sobre el texto del interior de la carta si quieres ajustar alguna palabra.
3. Haz clic en **"Imprimir / Guardar PDF"** con esta configuración:
   - **Tamaño:** Carta (Letter)
   - **Orientación:** Horizontal (Landscape)
   - **Márgenes:** Ninguno (None)
   - **Gráficos de fondo:** Activado
   - **Doble cara:** Voltear por el borde corto (*Flip on short edge*)
4. Dobla la hoja a la mitad por la línea punteada.

### 5. Probar antes de entregarla
Escanea el código QR impreso con tu propio celular: debe abrir la página navideña, mostrar el regalo sellado y, al tocarlo, lanzar confeti y revelar el correo y la contraseña con botones de copiar.
