"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useRef, useState } from "react";
import InterActionBtns from "./InterActionBtns";
import { Button } from "./ui/button";
import { Edit, X } from "lucide-react";
import Modal from "./Modal";
import { imageFileType } from "./types";
import { uploadImage } from "@/action";

export default function PublishPost() {
  const [text, setText] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const [imageFile, setImageFile] = useState<imageFileType | null>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textRef.current) {
      textRef.current.style.height = "0px";
      const scrollHeight = textRef.current.scrollHeight;
      textRef.current.style.height = scrollHeight + "px";
    }
  }, [text]);

  const handleSubmit = () => {
    console.log("Submitted:", { text, imageFile });
    if (text.length === 0) return;
    if (imageFile?.file) {
      uploadImage(imageFile)
        .then((res) => {
          console.log("Image uploaded:", res);
        })
        .catch((err) => {
          console.error("Upload error:", err);
        });
      setImageFile(null);
      setText("");
    }
  };

  return (
    <div className="p-4 border-b border-muted">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage
            className="h-10 w-10 rounded-full object-cover"
            src="https://github.com/shadcn.png"
          />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-2 w-full">
          <textarea
            ref={textRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's happening?"
            rows={2}
            className="w-full text-lg placeholder:text-muted-foreground resize-none overflow-y-auto border-none outline-none max-h-40"
          />

          {imageFile && (
            <div className="relative rounded-lg overflow-hidden">
              {/* Top Buttons */}
              <div className="absolute top-2 z-10 w-full flex justify-between px-2">
                <Button
                  className="bg-muted rounded-full hover:bg-muted text-white flex items-center gap-1"
                  onClick={() => setOpen(true)}
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  className="bg-muted hover:bg-muted rounded-full text-white w-8 h-8 flex items-center justify-center"
                  onClick={() => setImageFile(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Modal */}
              {open && (
                <Modal
                  open={open}
                  setOpen={setOpen}
                  imageFile={imageFile}
                  setImageFile={setImageFile}
                />
              )}
              {/* Image Preview */}
              <img
                src={imageFile?.previewImg}
                alt="Post Preview"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          )}

          {/* Action Buttons */}
          <InterActionBtns
            text={text}
            imageFile={imageFile}
            setImageFile={setImageFile}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}
