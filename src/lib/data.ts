import {
    Home,
    Inbox,
    Bell,
    Bookmark,
    Briefcase,
    Users,
    UserRound,
    CircleEllipsis,
    MessageSquare,
} from "lucide-react";

export const navItems = [
    {
        title: "Home",
        url: "#",
        icon: Home,
    },
    {
        title: "Inbox",
        url: "#",
        icon: Inbox,
    },
    {
        title: "Notifications",
        url: "#",
        icon: Bell,
    },
    {
        title: "Messages",
        url: "#",
        icon: MessageSquare,
    },
    {
        title: "Bookmarks",
        url: "#",
        icon: Bookmark,
    },
    {
        title: "Jobs",
        url: "#",
        icon: Briefcase,
    },
    {
        title: "Communities",
        url: "#",
        icon: Users,
    },
    {
        title: "Profile",
        url: "#",
        icon: UserRound,
    },
    {
        title: "More",
        url: "#",
        icon: CircleEllipsis,
    },
];

export const user = {
    name: "John Deo",
    username: "@johndeo",
    avatar: "https://ui.shadcn.com/avatars/shadcn.jpg",
    fallback: "MD",
};
