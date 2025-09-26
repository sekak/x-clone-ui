import React from "react";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { AvatarFallback } from "./ui/avatar";
import { MoreHorizontal } from "lucide-react";
import ImageKit from "./Image";
import BtnsFeedPost from "./BtnsFeedPost";

function Post() {
  return (
    <div className="border-b border-muted px-4 pt-4 pb-2 hover:bg-muted/20 transition-colors">
      <div className="flex items-start gap-2">
        <Avatar>
          <AvatarImage
            className="min-10 h-10 rounded-full object-cover"
            src="https://github.com/shadcn.png"
          />
          <AvatarFallback className="p-2">CN</AvatarFallback>
        </Avatar>
        <div className="flex flex-col w-full">
          <div className="flex justify-between">
            <div className="flex items-start gap-1">
              <span className="font-semibold text-sm">Chad</span>
              <span className="text-muted-foreground text-sm">@shadcn</span>
            </div>
            <MoreHorizontal className="w-6 h-6 cursor-pointer rounded-full hover:bg-blue-500/20 text-muted-foreground" />
          </div>
          <p className="text-foreground text-[14px] font-light">
            This is a post content preview...
          </p>
          <div>
            <ImageKit
              src="/test.png"
              alt="Post Image"
              width={600}
              height={200}
              className="rounded-2xl mt-2 border-2 border-white/30 object-contain"
            />
          </div>
          <BtnsFeedPost />
        </div>
      </div>
    </div>
  );
}

export default Post;
