'use client'

import { navItems, user } from "@/lib/data"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"
import { Feather, MoreHorizontal, Verified } from "lucide-react"
import Link from "next/link"
import { Button } from "./ui/button"

function LeftSidebar() {
    return (
        <div className="sticky top-0 flex flex-col h-screen xl:w-[250px] pr-3 border-r border-muted">
            <Link href='' className="flex items-center mt-2 mb-4 gap-4 p-4">
                <Verified size={24} />
                <span className="text-lg hidden xl:block">Med</span>
            </Link>
            <div className="h-full flex flex-col justify-between">
                <div className="flex flex-col items-center xl:items-start gap-4">
                    {navItems.map((item) => (
                        <Link key={item.title} href={item.url} className="flex items-center gap-4 bg-transparent text-foreground hover:bg-muted/40 rounded-3xl xl:pl-4 xl:pr-6 w-max py-2">
                            <item.icon className="w-6 h-6" />
                            <span className="text-lg hidden xl:block">{item.title}</span>
                        </Link>
                    ))}
                    <Button className="rounded-full text-lg font-bold h-10 w-10 xl:h-14 xl:w-full">
                        <Feather className="block xl:hidden" />
                        <span className="hidden xl:block">Post</span>
                    </Button>
                </div>
                <div className="flex items-center justify-between w-full py-2 hover:bg-muted/40 p-2 mb-2 rounded-md">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatar} className="w-10 h-10 rounded-full" />
                            <AvatarFallback>{user.fallback}</AvatarFallback>
                        </Avatar>
                        <div className="hidden xl:flex flex-col">
                            <span className="font-semibold">{user.name}</span>
                            <span className="text-sm text-muted hidden xl:block">
                                {user.username}
                            </span>
                        </div>
                    </div>
                    <MoreHorizontal size={20} className="hidden xl:block" />
                </div>
            </div>
        </div>
    )
}

export default LeftSidebar
