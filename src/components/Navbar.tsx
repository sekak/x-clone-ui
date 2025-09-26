"use client";
import React, { useState } from "react";
import NavigationMenu from "./ui/navigation-menu";

function Navbar() {
  const [navItem, setNavItem] = useState<"following" | "foryou">("foryou");
  const item = [
    {
      label: "For you",
      active: navItem === "foryou",
      href: "/",
    },
    {
      label: "Following",
      active: navItem === "following",
      href: "/following",
    },
  ];

  return (
    <nav className="sticky top-0 bg-black/20 backdrop-blur-[10px] border-b border-muted">
      <NavigationMenu items={item}/>
    </nav>
  );
}

export default Navbar;
