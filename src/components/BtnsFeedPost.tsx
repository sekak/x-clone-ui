"use client";
import {
  Calendar,
  ChartNoAxesColumn,
  Heart,
  MessageCircle,
  Repeat,
  Save,
} from "lucide-react";
import { Button } from "./ui/button";

const itemsBtn = [
  { name: "comments", icon: MessageCircle, value: 12 },
  { name: "repost", icon: Repeat, value: 5 },
  { name: "like", icon: Heart, value: 20 },
  { name: "view", icon: ChartNoAxesColumn, value: 100 },
  { name: "save", icon: Save, value: 8 },
];

function BtnsFeedPost() {
  return (
    <div className="flex w-full items-center">
      <div className="flex justify-between w-full gap-2 text-muted-foreground">
        {itemsBtn.map((item) => (
          <div key={item.name} className="flex items-center">
            <Button
              className="bg-transparent w-8 h-8 rounded-full hover:bg-blue-500/20"
            >
              <item.icon className="text-muted-foreground" />
            </Button>
            <span className="text-sm text-muted-foreground">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BtnsFeedPost;
