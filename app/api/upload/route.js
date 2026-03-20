import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request) {
  try {
    // Verify Cloudinary is configured
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret ||
        cloudName === 'your_cloud_name' || apiKey === 'your_api_key') {
      return Response.json(
        { error: 'Cloudinary is not configured. Please set CLOUDINARY_* in .env.local' },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) return Response.json({ error: 'No file provided' }, { status: 400 });

    // Validate file size (10MB max)
    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > 10 * 1024 * 1024) {
      return Response.json({ error: 'File is too large. Maximum size is 10MB.' }, { status: 400 });
    }

    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const mimeType = file.type;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(mimeType)) {
      return Response.json({ error: `File type "${mimeType}" is not supported. Use JPG, PNG, or PDF.` }, { status: 400 });
    }

    const fileType = mimeType.startsWith('image/') ? 'image' : 'pdf';
    const resourceType = fileType === 'pdf' ? 'raw' : 'image';
    const dataURI = `data:${mimeType};base64,${base64}`;

    const result = await cloudinary.uploader.upload(dataURI, {
      folder: 'handywrite/orders',
      resource_type: resourceType,
      // For PDFs, use auto detection
      ...(fileType === 'pdf' && { format: 'pdf' }),
    });

    return Response.json({
      url: result.secure_url,
      publicId: result.public_id,
      originalName: file.name,
      fileType,
    });
  } catch (err) {
    console.error('Cloudinary upload error:', err);
    return Response.json(
      { error: `Upload failed: ${err.message}` },
      { status: 500 }
    );
  }
}
