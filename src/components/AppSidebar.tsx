import { MessageCircle, Compass, Clock, HelpCircle } from "lucide-react";
import MiftahLogo from "@/assets/miftah_logo.png";

import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navigationItems = [
  { title: "Chat", url: "/", icon: MessageCircle },
  { title: "Discover", url: "/discover", icon: Compass },
  { title: "History", url: "/history", icon: Clock },
];

const bottomNavigationItems = [
  { title: "Help & Support", url: "/help", icon: HelpCircle },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar
      className={cn(
        "border-r border-sidebar-border bg-sidebar",
        isCollapsed ? "w-16" : "w-64"
      )}
      collapsible="icon"
    >
<SidebarHeader className="p-4 border-b border-sidebar-border">
  <div className="flex items-center justify-center">
    <img
      src={MiftahLogo}
      alt="Miftah Lifestyle Logo"
      className={isCollapsed ? "h-8 w-8" : "w-[210px] h-[95px]"} 
    />
  </div>
</SidebarHeader>
      <SidebarContent className="py-6 flex flex-col h-full">
        <SidebarGroup className="flex-1">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title} className="px-2">
                  <SidebarMenuButton asChild className="w-full">
                    <NavLink
                      to={item.url}
                      className={({ isActive: linkIsActive }) =>
                        cn(
                          "flex items-center gap-3 px-4 py-3 w-full rounded-none text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200",
                          linkIsActive && "bg-primary text-primary-foreground font-medium"
                        )
                      }
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!isCollapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {bottomNavigationItems.map((item) => (
                <SidebarMenuItem key={item.title} className="px-2">
                  <SidebarMenuButton asChild className="w-full">
                    <NavLink
                      to={item.url}
                      className={({ isActive: linkIsActive }) =>
                        cn(
                          "flex items-center gap-3 px-4 py-3 w-full rounded-none text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200",
                          linkIsActive && "bg-primary text-primary-foreground font-medium"
                        )
                      }
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!isCollapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}