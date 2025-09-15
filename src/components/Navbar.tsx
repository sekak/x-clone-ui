"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";

function Navbar() {
  const [navItem, setNavItem] = useState<"following" | "foryou">("foryou");
  const item = [
    {
      title: "For you",
      active: navItem === "foryou",
      onClick: () => setNavItem("foryou"),
    },
    {
      title: "Following",
      active: navItem === "following",
      onClick: () => setNavItem("following"),
    },
  ];

  return (
      <nav className="sticky top-0 bg-black/20 backdrop-blur-[10px] border-b border-muted">
        <div className="flex">
          {item.map((it, i) => (
            <span
              onClick={it.onClick}
            key={i}
            className={cn(
              "w-1/2 flex items-center justify-center p-4 font-bold border-b-3 border-transparent cursor-pointer",
              it.active ? "text-white border-blue-500" : "text-muted-foreground"
            )}
          >
            {it.title}
          </span>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
