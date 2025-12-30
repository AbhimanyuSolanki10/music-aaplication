import { IncomingMessage } from 'http';
import formidable, { File } from 'formidable';
import fs from 'fs/promises';
import path from 'path';
import { parseFile } from 'music-metadata';

export const uploadDir = path.join(process.cwd(), 'public', 'uploads');
export const audioDir = path.join(uploadDir, 'audio');
export const coverDir = path.join(uploadDir, 'covers');

export async function ensureUploadDirs() {
  await fs.mkdir(audioDir, { recursive: true });
  await fs.mkdir(coverDir, { recursive: true });
}

export async function parseFormData(req: any): Promise<{ fields: formidable.Fields; files: formidable.Files }> {
  await ensureUploadDirs();

  const form = formidable({
    uploadDir: audioDir,
    keepExtensions: true,
    maxFileSize: 50 * 1024 * 1024, // 50MB
    multiples: true,
  });

  return new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

export async function saveFile(file: File, type: 'audio' | 'cover'): Promise<{ path: string; filename: string }> {
  const timestamp = Date.now();
  const ext = path.extname(file.originalFilename || '');
  const filename = `${type}_${timestamp}${ext}`;
  const targetDir = type === 'audio' ? audioDir : coverDir;
  const targetPath = path.join(targetDir, filename);

  await fs.rename(file.filepath, targetPath);

  return {
    path: `/uploads/${type}s/${filename}`,
    filename,
  };
}

export async function deleteFile(filePath: string) {
  try {
    const fullPath = path.join(process.cwd(), 'public', filePath);
    await fs.unlink(fullPath);
  } catch (error) {
    console.error('Error deleting file:', error);
  }
}

export async function getAudioDuration(filePath: string): Promise<number> {
  try {
    const metadata = await parseFile(filePath);
    return Math.round(metadata.format.duration || 0);
  } catch (error) {
    console.error('Error getting audio duration:', error);
    return 0;
  }
}

export function validateAudioFile(file: File): boolean {
  const validMimeTypes = ['audio/mpeg', 'audio/mp3'];
  return validMimeTypes.includes(file.mimetype || '');
}

export function validateImageFile(file: File): boolean {
  const validMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  return validMimeTypes.includes(file.mimetype || '');
}
