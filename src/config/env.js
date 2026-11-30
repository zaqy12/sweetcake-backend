require('dotenv').config();

const path = require('path');

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: toInt(process.env.PORT, 5000),

  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: toInt(process.env.DB_PORT, 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'sweet_cake',
    connectionLimit: toInt(process.env.DB_CONNECTION_LIMIT, 10),
  },

  jwt: {
    secret: process.env.JWT_SECRET || '',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  upload: {
    dir: path.join(__dirname, '..', '..', 'uploads'),
    maxSizeMb: toInt(process.env.UPLOAD_MAX_SIZE_MB, 2),
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp'],
  },
};

// Gagal cepat saat boot: konfigurasi salah tidak boleh baru ketahuan di request pertama.
const missing = [];
if (!env.jwt.secret) missing.push('JWT_SECRET');
if (!env.db.host) missing.push('DB_HOST');
if (!env.db.database) missing.push('DB_NAME');
if (missing.length > 0) {
  throw new Error(
    `Konfigurasi environment belum lengkap: ${missing.join(', ')}. ` +
      'Salin backend/.env.example menjadi backend/.env lalu isi nilainya.',
  );
}

if (env.jwt.secret.length < 16) {
  console.warn('[config] Peringatan: JWT_SECRET terlalu pendek, gunakan minimal 16 karakter.');
}

module.exports = env;
