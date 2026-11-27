import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_IMAGES = 2;
// Low quality: 480px wide, quality 50 — saves ~90% credits vs product images
const REVIEW_TRANSFORM = [
  { width: 480, height: 480, crop: 'limit' },
  { quality: 50 },
];

export async function POST(request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('images');

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No images provided' }, { status: 400 });
    }

    if (files.length > MAX_IMAGES) {
      return NextResponse.json(
        { error: `Max ${MAX_IMAGES} images allowed` },
        { status: 400 }
      );
    }

    const urls = await Promise.all(
      files.map(async (file) => {
        // Size guard: reject > 5MB per image before upload
        if (file.size > 5 * 1024 * 1024) {
          throw new Error('Each image must be under 5MB');
        }
        const buffer  = Buffer.from(await file.arrayBuffer());
        const base64  = buffer.toString('base64');
        const dataURI = `data:${file.type};base64,${base64}`;

        const result = await cloudinary.uploader.upload(dataURI, {
          folder: 'bannu-masala/reviews',
          format: 'webp',
          transformation: REVIEW_TRANSFORM,
        });
        return result.secure_url;
      })
    );

    return NextResponse.json({ urls }, { status: 201 });
  } catch (error) {
    console.error('Review image upload error:', error);
    return NextResponse.json({ error: error.message || 'Upload failed' }, { status: 500 });
  }
}
