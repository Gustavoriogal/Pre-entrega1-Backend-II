import app from './app.js';
import { envConfig } from './config/env.config.js';

const PORT = envConfig.port;

app.listen(PORT, () => {
  console.log(`[Servidor] Ejecutándose en http://localhost:${PORT} (Entorno: ${envConfig.nodeEnv})`);
});
