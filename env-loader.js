/**
 * Environment Variable Loader
 *
 * Loads `.env` into `process.env` with Node's native `process.loadEnvFile()`,
 * replacing the `dotenv` package. Import it as a side effect before any module
 * that reads `process.env` at load time (for example `app.js`, which reads
 * `OPEN_API_CORS` and `SERVICES_ORIGINS` when it is evaluated).
 *
 * Imported first by `bin/tinyPen.js` and by `tokens.js`. ES modules evaluate
 * only once, so importing it from both places is safe.
 *
 * Behavior matches the previous `dotenv.config()` call:
 *   - Reads `.env` from `process.cwd()`, the same file `tokens.js` rewrites
 *     when it refreshes the RERUM access token.
 *   - Does not overwrite keys already in `process.env`, so PM2-injected env,
 *     CI secrets, and shell exports still take precedence.
 *   - Permissive: if `.env` is missing, logs a warning and continues.
 *
 * @module env-loader
 */

import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const envPath = resolve(process.cwd(), '.env')

if (existsSync(envPath)) {
  process.loadEnvFile(envPath)
  console.log(`\x1b[32m✓ [env-loader] Loaded environment file: ${envPath}\x1b[0m`)
} else {
  console.warn(`\x1b[33m✗ [env-loader] Missing environment file: ${envPath}\x1b[0m`)
}
