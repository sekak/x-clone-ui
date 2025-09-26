"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type SubNavItem = {
  href: string;
  label: string;
  active?: boolean;
};

type SubNavProps = {
  items?: SubNavItem[];
  className?: string;
  onItemClick?: (item: SubNavItem) => void;
};

const defaultItems: SubNavItem[] = [
  { href: "/for-you", label: "For you" },
  { href: "/following", label: "Following" },
];

export default function SubNav({
  items = defaultItems,
  className = "",
  onItemClick,
}: SubNavProps) {
  const pathname = usePathname();

  const renderNavItem = (item: SubNavItem) => {
    const isActive = item.active || pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "relative flex-1 text-center py-3 text-base font-medium transition-colors",
          isActive
            ? "text-black dark:text-white font-bold"
            : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200",          
        )}
        onClick={() => onItemClick?.(item)}
      >
        {item.label}
        {isActive && (
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-blue-500 rounded-t" />
        )}
      </Link>
    );
  };

  return (
    <nav
      className={cn(
        "flex w-full bg-white dark:bg-black",
        className
      )}
    >
      {items.map(renderNavItem)}
    </nav>
  );
}