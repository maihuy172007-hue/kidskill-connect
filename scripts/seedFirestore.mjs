/**
 * Script tự động đẩy toàn bộ dữ liệu 10 trung tâm kỹ năng TP.HCM, khóa học, học phí
 * và đường dẫn media (hình ảnh, video, âm thanh) lên Firebase Cloud Firestore (Gói Spark Miễn Phí).
 *
 * Cách chạy sau khi đã điền file .env:
 *   node scripts/seedFirestore.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { CENTERS_DATA } from '../src/data/mockData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return {};
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  const result = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim().replace(/^['"]|['"]$/g, '');
    result[key] = value;
  }
  return result;
}

const env = { ...loadEnv(path.join(rootDir, '.env')), ...process.env };

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error('❌ Thiếu cấu hình Firebase trong file .env (VITE_FIREBASE_API_KEY, VITE_FIREBASE_PROJECT_ID).');
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seed() {
  console.log(`🚀 Đang nạp ${CENTERS_DATA.length} trung tâm kỹ năng TP.HCM lên Firestore (${firebaseConfig.projectId})...`);
  for (const center of CENTERS_DATA) {
    await setDoc(doc(db, 'centers', center.id), {
      ...center,
      updatedAt: new Date().toISOString(),
    });
    console.log(`  ✓ Đã lưu: ${center.name} (${center.courses.length} khóa học)`);
  }
  console.log('✅ Hoàn tất nạp dữ liệu lên Firebase Cloud Firestore!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Lỗi khi nạp dữ liệu:', err);
  process.exit(1);
});
