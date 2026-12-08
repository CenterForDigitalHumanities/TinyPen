/**
 * Environment Variable Loader
 *
 * Loads `.env` into `process.env` with Node's native `process.loadEnvFile()`,
 * replacing the `dotenv` package. Import it as a side effect before any module
 * that reads `process.env` at load time.
 *
 * Imported first by `bin/tinyPen.js` and by `tokens.js`. ES modules evaluate
 * only once, so importing it from both places is safe.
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
