"use client";
import {
  ArrowLeft,
  RectangleHorizontal,
  RectangleVertical,
  Square,
} from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { ModalType } from "./types";
import Cropper, { Area } from "react-easy-crop";
import { useCroppedImg } from "@/hooks/useCroppedImg";

export default function Modal({
  imageFile,
  open,
  setOpen,
  setImageFile,
}: ModalType) {

  if (!open || !imageFile) return null;
  const { crop, zoom, setCrop, setZoom, handleSensitive, handleClickSave, getAspectRatio, handleCropComplete, handleAspect} = useCroppedImg(imageFile, setImageFile,setOpen)

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/50">
      <div className="flex flex-col relative rounded-2xl bg-muted max-w-[90%] w-[650px] h-[80%]">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-muted bg-black p-4 rounded-t-2xl">
          <ArrowLeft
            className="cursor-pointer"
            onClick={() => setOpen(false)}
          />
          <Button onClick={handleClickSave} className="rounded-full">
            Save
          </Button>
        </div>

        {/* Image Preview */}
        <div className="flex-1 w-full relative">
          {imageFile && (
            <Cropper
              image={imageFile.url}
              crop={crop}
              zoom={zoom}
              aspect={getAspectRatio()}
              onCropChange={setCrop}
              onCropComplete={handleCropComplete}
              onZoomChange={setZoom}
            />
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-black p-4 pt-2 rounded-b-2xl">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-8">
              <Square
                onClick={handleAspect("square")}
                className={cn(
                  "w-9 h-9 p-2 hover:bg-blue-600/20 rounded-full cursor-pointer",
                  imageFile.aspectRatio === "square" && "bg-blue-600/20"
                )}
              />
              <RectangleVertical
                onClick={handleAspect("original")}
                className={cn(
                  "w-9 h-9 p-2 hover:bg-blue-600/20 rounded-full cursor-pointer",
                  imageFile.aspectRatio === "original" && "bg-blue-600/20"
                )}
              />
              <RectangleHorizontal
                onClick={handleAspect("wide")}
                className={cn(
                  "w-9 h-9 p-2 hover:bg-blue-600/20 rounded-full cursor-pointer",
                  imageFile.aspectRatio === "wide" && "bg-blue-600/20"
                )}
              />
              <input
                type="range"
                step="0.1"
                min="1"
                max="3"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <Button
              size="sm"
              onClick={handleSensitive}
              className={cn(
                "rounded-full text-white bg-muted/10 border border-muted hover:bg-muted",
                imageFile.sensitive &&
                  "border border-red-600 text-red-500 hover:bg-red-600/10"
              )}
            >
              Sensitive
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
