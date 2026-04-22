import { createUploadClient } from "pushduck/client";
import type { AppUploadRouter } from "./upload";

export const upload = createUploadClient<AppUploadRouter>({
  endpoint: "/api/upload",
});

export function usePhotoUpload() {
  return upload.photo();
}

export function useVideoUpload() {
  return upload.video();
}