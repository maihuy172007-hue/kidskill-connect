import { collection, getDocs, addDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { CENTERS_DATA } from '../data/mockData';

const LOCAL_STORAGE_KEY = 'kidskill_consultations_local';

/**
 * Lấy danh sách các trung tâm & khóa học.
 * - Khi Firebase Firestore đã được cấu hình & có dữ liệu: đọc trực tiếp từ Firestore.
 * - Khi chưa gắn Firebase (chạy Local Bước 2) hoặc lỗi mạng: dùng dữ liệu chuẩn cục bộ.
 */
export async function fetchCenters() {
  if (!isFirebaseConfigured || !db) {
    return {
      centers: CENTERS_DATA,
      source: 'local',
    };
  }

  try {
    const q = query(collection(db, 'centers'), orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return {
        centers: CENTERS_DATA,
        source: 'local-fallback',
      };
    }

    const centers = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return {
      centers,
      source: 'firebase',
    };
  } catch (error) {
    console.warn('Không thể tải dữ liệu từ Firebase, dùng dữ liệu cục bộ:', error);
    return {
      centers: CENTERS_DATA,
      source: 'local-fallback',
    };
  }
}

/**
 * Lưu đơn đăng ký tư vấn mới của phụ huynh.
 * - Nếu Firebase đã cấu hình: lưu trực tiếp lên collection `consultations` trong Cloud Firestore.
 * - Nếu đang chạy thử ở Local chưa gắn Firebase: lưu vào localStorage để kiểm thử trọn luồng.
 */
export async function submitConsultation(payload) {
  const cleanPayload = {
    parentName: payload.parentName.trim(),
    phone: payload.phone.trim(),
    email: payload.email?.trim() || '',
    district: payload.district || '',
    childName: payload.childName?.trim() || '',
    childAge: payload.childAge,
    centerId: payload.centerId,
    centerName: payload.centerName,
    courseName: payload.courseName,
    courseTuition: payload.courseTuition || '',
    preferredTime: payload.preferredTime || 'Bất kỳ khung giờ nào',
    notes: payload.notes?.trim() || '',
    createdAt: new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, 'consultations'), {
        ...cleanPayload,
        serverTimestamp: serverTimestamp(),
        status: 'new',
      });

      return {
        id: docRef.id,
        storage: 'firebase',
        record: cleanPayload,
      };
    } catch (error) {
      console.warn('Firestore chưa sẵn sàng, tạm lưu trên trình duyệt:', error);
    }
  }

  // Fallback lưu cục bộ trên trình duyệt khi kiểm thử Local chưa gắn Firebase
  const localId = `LOCAL-${Date.now().toString().slice(-6)}`;
  const existing = getLocalConsultations();
  const newRecord = { id: localId, ...cleanPayload, status: 'local-demo' };
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([newRecord, ...existing]));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }

  return {
    id: localId,
    storage: 'local',
    record: newRecord,
  };
}

export function getLocalConsultations() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
