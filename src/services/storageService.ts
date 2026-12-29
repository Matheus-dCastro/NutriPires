import { isSupabaseConfigured, supabase } from '../lib/supabase';

export const MEDIA_BUCKET = 'portfolio-media';
export type MediaFolder = 'avatars' | 'projects' | 'materials';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const ALLOWED_MATERIAL_TYPES = [...ALLOWED_IMAGE_TYPES, 'application/pdf'];

export interface MediaAsset {
  name: string;
  path: string;
  folder: MediaFolder;
  publicUrl: string;
  createdAt?: string;
}

function sanitizeFileName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]/g, '-')
    .toLowerCase();
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo selecionado.'));
    reader.readAsDataURL(file);
  });
}

async function compressImageForDemo(file: File): Promise<string> {
  const dataUrl = await readFileAsDataUrl(file);
  if (!file.type.startsWith('image/')) return dataUrl;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 960;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.82));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export async function uploadMediaFile(
  file: File,
  folder: MediaFolder
): Promise<string> {
  const allowed = folder === 'materials' ? ALLOWED_MATERIAL_TYPES : ALLOWED_IMAGE_TYPES;
  if (!allowed.includes(file.type)) {
    throw new Error(
      folder === 'materials'
        ? 'Formato inválido. Envie JPG, PNG, WebP, AVIF ou PDF.'
        : 'Formato inválido. Envie uma imagem JPG, PNG, WebP ou AVIF.'
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('Arquivo muito grande. O limite máximo é de 5 MB.');
  }

  // Modo Demo (sem Supabase configurado): gera Data URL otimizado para preview local
  if (!isSupabaseConfigured || !supabase) {
    if (file.type === 'application/pdf') {
      return readFileAsDataUrl(file);
    }
    return compressImageForDemo(file);
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
  const base = sanitizeFileName(file.name.replace(/\.[^.]+$/, ''));
  const filePath = `${folder}/${Date.now()}-${base}.${ext}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    throw new Error(`Erro no upload para o Supabase Storage: ${error.message}`);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function listStorageMedia(): Promise<MediaAsset[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [];
  }

  const folders: MediaFolder[] = ['avatars', 'projects', 'materials'];
  const results = await Promise.all(
    folders.map(async (folder) => {
      const { data, error } = await supabase!.storage
        .from(MEDIA_BUCKET)
        .list(folder, { sortBy: { column: 'created_at', order: 'desc' } });

      if (error || !data) return [] as MediaAsset[];

      return data
        .filter((item) => item.name && !item.name.startsWith('.'))
        .map((item) => {
          const path = `${folder}/${item.name}`;
          const { data: urlData } = supabase!.storage
            .from(MEDIA_BUCKET)
            .getPublicUrl(path);
          return {
            name: item.name,
            path,
            folder,
            publicUrl: urlData.publicUrl,
            createdAt: item.created_at ?? undefined,
          };
        });
    })
  );

  return results.flat();
}

export async function deleteStorageMedia(path: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([path]);
  if (error) {
    throw new Error(`Erro ao excluir arquivo do Storage: ${error.message}`);
  }
}
