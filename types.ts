export interface UploadedImage {
  file: File;
  previewUrl: string;
  base64Data: string; // Raw base64 without prefix
  mimeType: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  resultImage: string | null; // Full Data URL
}