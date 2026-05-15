import { createUploadConfig } from "pushduck/server";

const { s3 } = createUploadConfig()
  .provider("cloudflareR2", {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
    accountId: process.env.CLOUDFLARE_R2_ACCOUNT_ID!,
    bucket: process.env.CLOUDFLARE_R2_UPLOAD_BUCKET!,
  })
  .paths({
    prefix: "uploads",
  })
  .defaults({
    maxFileSize: "10MB",
    acl: "public-read",
  })
  .build();

export const uploadRouter = s3.createRouter({
  photo: s3
    .image()
    .maxFileSize("10MB")
    .maxFiles(20)
    .accept(["image/jpeg", "image/png", "image/webp", "image/gif"]),

  video: s3
    .file()
    .maxFileSize("100MB")
    .maxFiles(5)
    .accept(["video/mp4", "video/quicktime", "video/webm"]),

  media: s3
    .file()
    .maxFileSize("100MB")
    .maxFiles(20)
    .accept(["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/quicktime", "video/webm"]),
});

export type AppUploadRouter = typeof uploadRouter;