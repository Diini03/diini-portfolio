import { FileText, FolderKanban, Home, Images, LayoutDashboard, PenSquare, Tags, User, Users, type LucideIcon } from "lucide-react";

export type AdminView = "overview" | "projects" | "posts" | "cv" | "about" | "home" | "gallery" | "categories" | "subscribers";

export const NAV: { group: string; items: { id: AdminView; label: string; icon: LucideIcon }[] }[] = [
  { group: "", items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }] },
  {
    group: "Content",
    items: [
      { id: "projects", label: "Projects", icon: FolderKanban },
      { id: "posts", label: "Writing", icon: PenSquare },
      { id: "cv", label: "CV & Experience", icon: FileText },
    ],
  },
  {
    group: "Pages",
    items: [
      { id: "home", label: "Home", icon: Home },
      { id: "about", label: "About", icon: User },
      { id: "gallery", label: "Gallery", icon: Images },
    ],
  },
  {
    group: "More",
    items: [
      { id: "categories", label: "Categories", icon: Tags },
      { id: "subscribers", label: "Subscribers", icon: Users },
    ],
  },
];
