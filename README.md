# MedES

Enciclopedia de medicina para estudiantes de Medicina, Enfermería y otras ciencias de la salud. Funciona en el navegador del móvil o del ordenador, en español, inglés, francés y portugués.

**Qué incluye**
- 47 asignaturas y unos 730 temas, agrupados en ciencias básicas, asignaturas clínicas, salud pública y otras titulaciones.
- 58 artículos completos escritos en 4 niveles (Fácil, Estudiante, Avanzado, Experto).
- Visor 3D del cuerpo humano por capas (piel, huesos, músculos, órganos, vasos, nervios, linfático) y 6 órganos que se separan en sus partes.
- Enfermedades y anomalías: 100 enfermedades con fichas, «cómo ataca al cuerpo paso a paso» y animaciones propias.
- Plan de estudio para exámenes y tutor con IA.

> MedES es una herramienta educativa. No sustituye la consulta con un profesional sanitario. El contenido debe revisarse con bibliografía actual.

## Publicarla en GitHub Pages
1. Crea un repositorio en GitHub (por ejemplo `medes`) y sube todos estos archivos.
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En unos minutos estará en `https://TU-USUARIO.github.io/medes/`.

## Activar la IA (chat, fichas «IA» y traducciones)
Sin configurar nada, todo funciona salvo la IA. Para activarla necesitas un pequeño servidor gratuito que guarde tu clave en secreto. Sigue los pasos de [`worker/README.md`](worker/README.md) y después pon la dirección del servidor en `config.js`:

```js
window.MEDES_AI_URL = 'https://medes-ai.TU-USUARIO.workers.dev';
```

**Nunca pongas tu clave de API en este repositorio**: es público.

## Estructura
| Ruta | Contenido |
|---|---|
| `index.html` | La app completa (interfaz, lógica y animaciones) |
| `config.js` | Dirección del servidor de IA |
| `content/` | Temario, artículos y enfermedades |
| `organs/` | Modelos 3D y textos de los órganos |
| `worker/` | Servidor de IA para Cloudflare Workers |

## Licencias y créditos
- **Código** (`index.html`, `config.js`, `worker/`, textos en `content/`): licencia MIT, ver [`LICENSE`](LICENSE).
- **Modelos 3D** (`organs/*.json`): obras derivadas de **BodyParts3D**, © The Database Center for Life Science (DBCLS), licencia [CC BY-SA 2.1 Japón](https://creativecommons.org/licenses/by-sa/2.1/jp/), y de **Z-Anatomy** (github.com/Z-Anatomy/Models-of-human-anatomy), licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Estos archivos se distribuyen bajo esas mismas licencias. Ver [`CREDITS.md`](CREDITS.md).
- **three.js** r128 (MIT), cargado desde cdnjs.
