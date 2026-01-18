import { createClient } from './client';

export async function uploadFile(file: File, bucket: string = 'portfolio') {
    const supabase = createClient();

    const timestamp = Date.now();
    const cleanName = file.name.replace(/[^a-zA-Z0-9.]/g, '_');
    const filePath = `${timestamp}_${cleanName}`;

    const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
        });

    if (error) {
        throw error;
    }

    const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

    return publicUrl;
}

export async function deleteFile(url: string, bucket: string = 'portfolio') {
    if (!url || !url.includes('supabase.co')) return;

    const supabase = createClient();

    // Extract file path from public URL
    // Standard Supabase URL: https://[project].supabase.co/storage/v1/object/public/[bucket]/[path]
    const parts = url.split(`/public/${bucket}/`);
    if (parts.length < 2) return;

    const filePath = parts[1];

    const { error } = await supabase.storage
        .from(bucket)
        .remove([filePath]);

    if (error) {
        // Log locally but don't break the flow
    }
}
