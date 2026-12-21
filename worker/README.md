# Servidor de IA de MedES (Cloudflare Worker)

Este pequeño servidor recibe las preguntas de la app, las envía a la API de Claude con **tu** clave y devuelve la respuesta. La clave se guarda como secreto en Cloudflare y nunca aparece en GitHub ni en el navegador.

## 1. Consigue una clave de la API de Claude
1. Entra en https://console.anthropic.com y crea una cuenta.
2. Añade saldo y **pon un límite de gasto mensual** en la configuración de facturación, para que nunca pagues más de lo que quieras.
3. Crea una **API key** y cópiala (empieza por `sk-ant-`). No la compartas con nadie.

## 2. Crea el Worker (desde el navegador, sin instalar nada)
1. Crea una cuenta gratuita en https://dash.cloudflare.com.
2. Ve a **Workers & Pages → Create → Worker**, ponle de nombre `medes-ai` y pulsa **Deploy**.
3. Pulsa **Edit code**, borra lo que haya, pega el contenido de `src/index.js` y pulsa **Deploy**.
4. En el Worker, ve a **Settings → Variables and Secrets** y añade:
   | Nombre | Tipo | Valor |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | **Secret** | tu clave `sk-ant-…` |
   | `ALLOWED_ORIGINS` | Text | `https://TU-USUARIO.github.io` |
   | `DAILY_LIMIT` | Text | `60` (consultas por persona y día) |
   | `MODEL` | Text | `claude-haiku-5-5` (opcional; es el más económico) |
5. **Límite diario (recomendado):** en **Storage & Databases → KV** crea un espacio llamado `medes-rate`. Después, en tu Worker, **Settings → Bindings → Add → KV namespace**, con el nombre de variable `RATE` y el espacio `medes-rate`.
6. Copia la dirección del Worker (algo como `https://medes-ai.TU-USUARIO.workers.dev`).

## 3. Conecta la app
En el `config.js` del repositorio:
```js
window.MEDES_AI_URL = 'https://medes-ai.TU-USUARIO.workers.dev';
```
Sube el cambio a GitHub y recarga la app: el chat y las fichas «IA» ya funcionarán.

## Seguridad y costes
- Solo las webs de `ALLOWED_ORIGINS` pueden usar el Worker desde un navegador, y cada persona tiene un límite diario. Aun así, alguien con conocimientos podría llamarlo directamente, así que **el límite de gasto de la consola de Anthropic es tu protección principal**.
- Cada respuesta tiene un tamaño máximo (`MAX_TOKENS`, por defecto 2000).
- El Worker solo responde a temas de medicina y estudio.
- Plan gratuito de Cloudflare Workers: suficiente para empezar. Pagas solo el uso de la API de Claude.

## Con la línea de comandos (opcional)
```bash
cd worker
npx wrangler login
npx wrangler kv namespace create RATE      # pega el id en wrangler.toml
npx wrangler secret put ANTHROPIC_API_KEY  # pega tu clave
npx wrangler deploy
```
