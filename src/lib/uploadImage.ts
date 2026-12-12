import axios from "axios";

/** Uploads an image through /api/upload (Cloudinary) and returns its URL. */
export async function uploadImage(file: File, onProgress?: (percent: number) => void): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  try {
    const res = await axios.post("/api/upload", form, {
      onUploadProgress: (e) => {
        if (onProgress && e.total) onProgress(Math.round((e.loaded / e.total) * 100));
      },
    });
    return res.data.url as string;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Image upload failed");
  }
}
