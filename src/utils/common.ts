import { supabase } from "./supabaseClient";
import { v4 as uuidv4 } from 'uuid';

export const uploadToSupabase = async (file: File): Promise<string> => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${uuidv4()}.${fileExt}`;
  const filePath = `profile/${fileName}`;

  const { error } = await supabase.storage
    .from('avatars') // your bucket name
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    console.error('Supabase upload error:', error.message);
    throw new Error('Failed to upload image');
  }

  const { data: publicUrlData } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);

  return publicUrlData?.publicUrl || '';
};
