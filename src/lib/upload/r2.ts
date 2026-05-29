import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import config from "../../app/config";
import { randomUUID } from "crypto";

const client = new S3Client({
  region: "auto",
  endpoint: `https://${config.cloudflare_r2_account_id}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: config.cloudflare_r2_access_key_id!,
    secretAccessKey: config.cloudflare_r2_secret_access_key!,
  },
});

const BUCKET = config.cloudflare_r2_bucket_name!;
const CDN_URL = process.env.CLOUDFLARE_R2_PUBLIC_URL ?? "";

export async function uploadFile(
  buffer: Buffer,
  mimeType: string,
  folder = "products"
): Promise<string> {
  const ext = mimeType.split("/")[1];
  const key = `${folder}/${randomUUID()}.${ext}`;

  await client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: buffer,
      ContentType: mimeType,
    })
  );

  return `${CDN_URL}/${key}`;
}

export async function deleteFile(url: string): Promise<void> {
  const key = url.replace(`${CDN_URL}/`, "");
  await client.send(
    new DeleteObjectCommand({ Bucket: BUCKET, Key: key })
  );
}

export async function getPresignedUploadUrl(
  key: string,
  mimeType: string,
  expiresInSeconds = 3600
): Promise<string> {
  return getSignedUrl(
    client,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: mimeType }),
    { expiresIn: expiresInSeconds }
  );
}
