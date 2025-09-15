import React from "react";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { AvatarFallback } from "./ui/avatar";
import { MoreHorizontal } from "lucide-react";
import ImageKit from "./Image";

function Post() {
  return (
    <div>
      <div className="flex items-start gap-2 border-b border-muted p-4">
        <Avatar>
          <AvatarImage
            className="min-10  h-10 rounded-full object-cover"
            src="https://github.com/shadcn.png"
          />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-0.5 w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm">Chad</span>
              <span className="text-muted-foreground text-sm">@shadcn</span>
            </div>
            <MoreHorizontal
              className="p-2 w-9 h-9 cursor-pointer rounded-full hover:bg-blue-500/20 text-muted-foreground"
            />
          </div>
          <p className="text-foreground text-sm font-light">
            This is a post content preview...
          </p>
          <div>
            <ImageKit
              src="/Screenshot_from_2025-09-04_13-17-52_Km0PM28rV.png?updatedAt=1757776086781.png"
              alt="Post Image"
              width={600}
              height={200}
              className="rounded-2xl mt-2 border-2 border-white/30 object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Post;
