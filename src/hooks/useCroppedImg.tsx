import { useCallback, useState } from "react";
import { Area } from "react-easy-crop";
import { ModalType } from "@/components/types"; // Adjust the import path

// Type for the createCroppedImage return value
type CroppedImageResult = { file: File; previewImg: string } | null;

// Utility function to create cropped image
export const createCroppedImage = async (
  imageFile: ModalType["imageFile"],
  cropComplete: Area | null
): Promise<CroppedImageResult> => {
  if (!cropComplete || !imageFile) return null;

  const image = new Image();
  image.src = imageFile.url;

  // Wait for image to load
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error("Failed to load image"));
  });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  canvas.width = cropComplete.width;
  canvas.height = cropComplete.height;

  ctx.drawImage(
    image,
    cropComplete.x,
    cropComplete.y,
    cropComplete.width,
    cropComplete.height,
    0,
    0,
    cropComplete.width,
    cropComplete.height
  );

  return new Promise<CroppedImageResult>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to create blob"));
          return;
        }
        const previewImg = URL.createObjectURL(blob);
        const file = new File([blob], imageFile.file.name, {
          type: imageFile.file.type,
        });
        resolve({ file, previewImg });
      },
      imageFile.file.type
    );
  });
};

// Custom hook for image cropper logic
export const useCroppedImg = (
  imageFile: ModalType["imageFile"],
  setImageFile: ModalType["setImageFile"],
  setOpen: ModalType["setOpen"]
) => {
  const [crop, setCrop] = useState<{ x: number; y: number }>({
    x: imageFile?.x || 0,
    y: imageFile?.y || 0,
  });
  const [zoom, setZoom] = useState(imageFile?.zoom || 1);
  const [cropComplete, setCropComplete] = useState<Area | null>(null);

  const handleCropComplete = useCallback((_: Area, croppedAreaPixels: Area) => {
    setCropComplete(croppedAreaPixels);
  }, []);

  const handleClickSave = useCallback(async () => {
    if (!cropComplete || !imageFile?.url) {
      console.error("No cropped area or image URL available");
      setOpen(false);
      return;
    }

    try {
      const result = await createCroppedImage(imageFile, cropComplete);
      if (!result) {
        console.error("Failed to create cropped image");
        setOpen(false);
        return;
      }

      const { file, previewImg } = result;
      const updatedImageFile = {
        ...imageFile,
        file,
        previewImg,
        width: cropComplete.width,
        height: cropComplete.height,
        x: crop.x,
        y: crop.y,
        zoom,
      };

      setImageFile({
        ...updatedImageFile,
      });

      setOpen(false);
    } catch (error) {
      console.error("Error saving cropped image:", error);
      setOpen(false);
    }
  }, [cropComplete, imageFile, setImageFile, setOpen]);

  const getAspectRatio = useCallback(() => {
    if (!imageFile) return 1;

    switch (imageFile.aspectRatio) {
      case "square":
        return 1;
      case "wide":
        return 16 / 9;
      default:
        return imageFile.width / imageFile.height;
    }
  }, [imageFile]);

  const handleAspect = useCallback(
    (aspectRatio?: "square" | "wide" | "original", sensitive?: boolean) => () => {
      if (!imageFile) return;
      setImageFile({
        ...imageFile,
        aspectRatio: sensitive ? imageFile.aspectRatio : aspectRatio,
        sensitive: sensitive ? !imageFile.sensitive : imageFile.sensitive,
      });
    },
    [imageFile, setImageFile]
  );

  const handleSensitive = () =>{

    
  }

  return {
    crop,
    setCrop,
    zoom,
    setZoom,
    cropComplete,
    handleCropComplete,
    handleClickSave,
    getAspectRatio,
    handleAspect,
    handleSensitive
  };
};