"use client";
import { Calendar, GiftIcon, Image, PaintRoller } from "lucide-react";
import { Button } from "./ui/button";
import { getImageDimensions } from "@/lib/getImageDimension";
import { InterActionType } from "./types";

const itemsBtn = [
  { name: "image", icon: Image },
  { name: "gif", icon: GiftIcon },
  { name: "poll", icon: PaintRoller },
  { name: "emoji", icon: Calendar },
  { name: "schedule", icon: Calendar },
];

function InterActionBtns({ text, handleSubmit, setImageFile }: InterActionType) {

  const handleClick = (btn: { name: string }) => {
    if (btn.name === "image") {
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.click();

      fileInput.onchange = async () => {
        const file = fileInput.files ? fileInput.files[0] : null;
        if (file) {
          const previewUrl = URL.createObjectURL(file);
          const { width, height } = await getImageDimensions(file);
          setImageFile({
            file,
            width: width,
            height: height,
            url: previewUrl,
            previewImg: previewUrl,
          });
        }
      };
    }
  };

  return (
    <div className="flex justify-between items-center border-t border-muted pt-2">
      <div className="flex gap-2 text-muted-foreground">
        {itemsBtn.map((item) => (
          <Button
            onClick={() => handleClick(item)}
            key={item.name}
            className="bg-transparent w-8 h-8 rounded-full hover:bg-blue-500/20"
          >
            <item.icon className="text-blue-500" />
          </Button>
        ))}
      </div>
      <div className="flex items-center">
        <span className="text-muted-foreground text-sm mr-4">
          {text.length}/280
        </span>
        <Button
          onClick={() => handleSubmit()}
          disabled={text.length === 0}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full px-4 py-2"
        >
          Post
        </Button>
      </div>
    </div>
  );
}

export default InterActionBtns;
