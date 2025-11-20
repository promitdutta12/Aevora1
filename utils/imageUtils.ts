import { UploadedImage } from "../types";

export const processFile = (file: File): Promise<UploadedImage> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Extract raw base64 and mime type
      // format: data:image/jpeg;base64,....
      const match = result.match(/^data:(.+);base64,(.+)$/);
      if (match) {
        resolve({
          file,
          previewUrl: result,
          mimeType: match[1],
          base64Data: match[2],
        });
      } else {
        reject(new Error("Invalid file format"));
      }
    };
    reader.onerror = (error) => reject(error);
  });
};