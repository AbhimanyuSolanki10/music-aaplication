import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IAlbum extends Document {
  _id: string;
  name: string;
  artistId: string;
  artistName: string;
  coverImage: string;
  songs: string[];
  createdAt: Date;
  updatedAt: Date;
}

const AlbumSchema = new Schema<IAlbum>(
  {
    name: {
      type: String,
      required: [true, 'Album name is required'],
      trim: true,
    },
    artistId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    artistName: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      default: '/default-album-cover.jpg',
    },
    songs: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Song',
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Album: Model<IAlbum> = mongoose.models.Album || mongoose.model<IAlbum>('Album', AlbumSchema);

export default Album;
