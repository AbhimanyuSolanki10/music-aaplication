import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/utils/auth';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || (currentUser.role !== 'ARTIST' && currentUser.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'Unauthorized. Only artists can upload files.' },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const result: any = {};

    // Handle audio file upload
    const audioFile = formData.get('audio') as File | null;
    if (audioFile) {
      console.log('Uploading audio file:', audioFile.name, audioFile.type, audioFile.size);

      // Validate MP3
      if (!audioFile.type.includes('audio/mpeg') && !audioFile.type.includes('audio/mp3')) {
        return NextResponse.json(
          { error: 'Invalid audio file. Only MP3 files are allowed.' },
          { status: 400 }
        );
      }

      // Create upload directory
      const uploadDir = join(process.cwd(), 'public', 'uploads', 'audio');
      await mkdir(uploadDir, { recursive: true });

      // Generate unique filename
      const timestamp = Date.now();
      const filename = `audio_${timestamp}.mp3`;
      const filepath = join(uploadDir, filename);

      // Save file
      const bytes = await audioFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filepath, buffer);

      console.log('Audio file saved to:', filepath);

      // Set default duration (we'll detect it on the client side or you can manually enter it)
      const duration = 180; // Default 3 minutes

      result.audioPath = `/uploads/audio/${filename}`;
      result.duration = duration;
    }

    // Handle cover image upload
    const coverFile = formData.get('cover') as File | null;
    if (coverFile) {
      console.log('Uploading cover image:', coverFile.name, coverFile.type, coverFile.size);

      // Validate image
      const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validImageTypes.includes(coverFile.type)) {
        return NextResponse.json(
          { error: 'Invalid image file. Only JPG, PNG, and WebP are allowed.' },
          { status: 400 }
        );
      }

      // Create upload directory
      const uploadDir = join(process.cwd(), 'public', 'uploads', 'covers');
      await mkdir(uploadDir, { recursive: true });

      // Generate unique filename
      const timestamp = Date.now();
      const ext = coverFile.name.split('.').pop();
      const filename = `cover_${timestamp}.${ext}`;
      const filepath = join(uploadDir, filename);

      // Save file
      const bytes = await coverFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filepath, buffer);

      console.log('Cover image saved to:', filepath);

      result.coverImage = `/uploads/covers/${filename}`;
    }

    console.log('Upload successful:', result);

    return NextResponse.json({
      success: true,
      ...result,
    });

  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload files' },
      { status: 500 }
    );
  }
}
