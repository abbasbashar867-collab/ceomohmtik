import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, isFirebaseConfigured } from './firebase';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export interface UploadResult {
  url: string;
  storagePath: string;
  fileName: string;
  size: number;
  contentType: string;
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'نوع الملف غير مدعوم. يرجى رفع صورة بصيغة JPG أو PNG أو WEBP.',
    };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'حجم الصورة يتجاوز الحد المسموح (5 ميجابايت).',
    };
  }
  return { valid: true };
}

/**
 * Uploads an image file to Firebase Storage when configured,
 * or converts to a validated Data URL for local/offline mode.
 */
export async function uploadProtectedImage(
  file: File,
  folderPath: string
): Promise<UploadResult> {
  const validation = validateImageFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const storagePath = `${folderPath}/${safeName}`;

  if (isFirebaseConfigured()) {
    const storageRef = ref(storage, storagePath);
    const snapshot = await uploadBytes(storageRef, file, {
      contentType: file.type,
    });
    const url = await getDownloadURL(snapshot.ref);
    return {
      url,
      storagePath,
      fileName: file.name,
      size: file.size,
      contentType: file.type,
    };
  }

  // Local fallback when Firebase env vars are not set
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('فشل قراءة الملف'));
      }
    };
    reader.onerror = () => reject(new Error('فشل قراءة الملف'));
    reader.readAsDataURL(file);
  });

  return {
    url: dataUrl,
    storagePath,
    fileName: file.name,
    size: file.size,
    contentType: file.type,
  };
}
