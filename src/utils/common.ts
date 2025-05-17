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

export function formatDate(isoString: string) {
  const date = new Date(isoString);

  // const day = date.getDate();
  // const month = date.toLocaleString('default', { month: 'long' });
  // const year = date.getFullYear();

  // const hour = date.getHours();
  // const minutes = date.getMinutes();

  // const getOrdinal = (n:any) => {
  //   const s = ['th', 'st', 'nd', 'rd'];
  //   const v = n % 100;
  //   return n + (s[(v - 20) % 10] || s[v] || s[0]);
  // };

  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  // return `${getOrdinal(day)} ${month} ${year} ${formattedTime}`;
  return `${formattedTime}`;
}

// console.log(formatDate("2025-05-17T08:34:36.094Z"));
// // Output: 17th May 2025 09:34 AM (in local timezone)
