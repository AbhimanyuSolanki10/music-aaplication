import mongoose from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Song from '@/lib/models/Song';
import Album from '@/lib/models/Album';
import User from '@/lib/models/User';
import { getCurrentUser } from '@/lib/utils/auth';
import { songSchema } from '@/lib/utils/validation';

// GET all songs with filters
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const genre = searchParams.get('genre');
    const mine = searchParams.get('mine');
    const artistId = searchParams.get('artistId');
    const artistEmail = searchParams.get('artistEmail');
    const albumId = searchParams.get('albumId');
    const mode = searchParams.get('mode');

    let query: any = {};

    // Determine current user (if any) to apply role-based visibility
    const currentUser = await getCurrentUser();

    // If user is logged in and is an ARTIST, they should only see their own songs
    // (both public and private). If user is logged in and is a USER, they should
    // see all songs. If no user (guest), default to public songs only.
    const isArtist = currentUser?.role === 'ARTIST';
    const isUserRole = currentUser?.role === 'USER';

    // Apply filters
    if (search) {
      query.$text = { $search: search };
    }
    if (genre) {
      query.genre = genre;
    }
    // If an artistEmail is provided, resolve the user and filter by their ObjectId
    if (artistEmail) {
      try {
        const artistUser = await User.findOne({ email: artistEmail.toLowerCase() }).select('_id');
        if (artistUser && artistUser._id) {
          query.artistId = artistUser._id;
        }
      } catch (e) {
        // ignore lookup errors and fall back to artistId if provided
      }
    }
    if (artistId) {
      // Convert string artistId to MongoDB ObjectId for proper matching
      try {
        query.artistId = new mongoose.Types.ObjectId(artistId);
      } catch (e) {
        // Invalid ObjectId format, skip this filter
      }
    }
    if (albumId) {
      // Convert string albumId to MongoDB ObjectId for proper matching
      try {
        query.albumId = new mongoose.Types.ObjectId(albumId);
      } catch (e) {
        // Invalid ObjectId format, skip this filter
      }
    }
    // Mode handling: if mode is provided and not '*', apply it. If mode is '*',
    // skip mode filtering. Default behavior depends on authentication/role below.
    let explicitMode: string | null = null;
    if (mode) {
      if (mode !== '*') explicitMode = mode;
    }

    // Role-based behavior
    if (isArtist) {
      // Artist: restrict to their own songs regardless of other artist filters
      try {
        query.artistId = new mongoose.Types.ObjectId(currentUser.userId);
      } catch (e) {
        // ignore
      }
      // Do not apply mode default; if explicitMode provided, apply it
      if (explicitMode) query.mode = explicitMode;
    } else if (isUserRole) {
      // USER role: show all songs (no mode filter) but apply explicitMode or other filters
      if (explicitMode) query.mode = explicitMode;
      // otherwise, no mode filter (returns all)
    } else {
      // Guest (not authenticated): default to public songs unless explicit mode given
      if (explicitMode) query.mode = explicitMode;
      else query.mode = 'public';
    }

    const songs = await Song.find(query)
      .populate('artistId', 'name')
      .populate('albumId', 'name coverImage')
      .sort({ createdAt: -1 })
      .limit(100);

    return NextResponse.json({
      success: true,
      songs,
    });

  } catch (error: any) {
    console.error('Get songs error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch songs' },
      { status: 500 }
    );
  }
}

// POST create a new song
export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || (currentUser.role !== 'ARTIST' && currentUser.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'Unauthorized. Only artists can create songs.' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validate input
    const validatedData = songSchema.parse(body);

    await connectDB();

    // Get artist name
    const artist = await User.findById(currentUser.userId);
    if (!artist) {
      return NextResponse.json(
        { error: 'Artist not found' },
        { status: 404 }
      );
    }

    // Handle album
    let albumId = body.albumId;
    if (validatedData.albumName && !albumId) {
      // Create or find album
      let album = await Album.findOne({
        name: validatedData.albumName,
        artistId: currentUser.userId,
      });

      if (!album) {
        album = await Album.create({
          name: validatedData.albumName,
          artistId: currentUser.userId,
          artistName: artist.name,
          coverImage: body.coverImage || '/default-album-cover.jpg',
        });
      }

      albumId = album._id;
    }

    // Create song
    const song = await Song.create({
      title: validatedData.title,
      audioPath: body.audioPath,
      artistId: currentUser.userId,
      artistName: artist.name,
      genre: validatedData.genre,
      tags: validatedData.tags,
      lyrics: validatedData.lyrics,
      coverImage: body.coverImage || '/default-cover.jpg',
      duration: body.duration || 0,
      mode: validatedData.mode,
      albumId,
    });

    // Add song to album if album exists
    if (albumId) {
      await Album.findByIdAndUpdate(albumId, {
        $addToSet: { songs: song._id },
      });
    }

    return NextResponse.json({
      success: true,
      song,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create song error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create song' },
      { status: 500 }
    );
  }
}
