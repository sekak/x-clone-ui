import {
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
} from "@imagekit/next";
import { imageFileType } from "./components/types";
import { exit } from "process";

const authenticator = async () => {
  let authParams;
  try {
    authParams = await fetch("/api/upload-auth");
    if (!authParams.ok) {
      throw new Error("Failed to fetch auth parameters");
    }
    return await authParams.json();
  } catch (error) {
    console.error("Error fetching auth parameters:", error);
    throw error;
  }
};

export async function uploadImage(props: imageFileType) {
  const { file, sensitive, aspectRatio } = props;
  if (!file) {
    throw new Error("No file provided for upload");
  }

  let authParams;
  try {
    authParams = await authenticator();
  } catch (error) {
    throw new Error("Authentication failed");
  }

  const { token, signature, expire, publicKey } = authParams;
  const abortController = new AbortController();
  const transformation = `w-${props.width},h-${props.height}`;

  console.log("Transformation:", transformation);
  try {
    const uploadResponse = await upload({
      file: file,
      fileName: file.name,
      token,
      signature,
      expire,
      publicKey,
      abortSignal: abortController.signal,
      transformation: {
        pre: transformation,
      },
    });
    console.log("Upload successful:", uploadResponse);
  } catch (error) {
    if (error instanceof ImageKitAbortError) {
      console.error("Upload aborted:", error.reason);
    } else if (error instanceof ImageKitInvalidRequestError) {
      console.error("Invalid request:", error.message);
    } else if (error instanceof ImageKitUploadNetworkError) {
      console.error("Network error:", error.message);
    } else if (error instanceof ImageKitServerError) {
      console.error("Server error:", error.message);
    } else {
      // Handle any other errors that may occur.
      console.error("Upload error:", error);
    }
  }
}
