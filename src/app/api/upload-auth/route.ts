import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET() {
  const { token, signature, expire } = getUploadAuthParams({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY as string,
  });

  return Response.json({
    token,
    signature,
    expire,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  });
}
