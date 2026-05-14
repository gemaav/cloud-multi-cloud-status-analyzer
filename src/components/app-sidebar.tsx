import React from "react";
import { LayoutDashboard, Server, Info, ShieldCheck, MessagesSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  return (
    <Sidebar className="border-r border-border/50 bg-sidebar/80 backdrop-blur-xl">
      <SidebarHeader className="border-b border-border/50 pb-4">
        <div className="flex items-center gap-3 px-4 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 shadow-lg shadow-blue-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-foreground">CirsaCloud Status</span>
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Cloud Health Monitor</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Monitoring</SidebarGroupLabel>
          <SidebarMenu className="px-2">
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/"} tooltip="Dashboard">
                <Link to="/" className="flex items-center gap-3 py-6">
                  <LayoutDashboard className="size-5" />
                  <span className="font-medium">General Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/services"} tooltip="Services">
                <Link to="/services" className="flex items-center gap-3 py-6">
                  <Server className="size-5" />
                  <span className="font-medium">Service Directory</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/chat"} tooltip="Consulta Chat">
                <Link to="/chat" className="flex items-center gap-3 py-6">
                  <MessagesSquare className="size-5" />
                  <span className="font-medium">Consulta Chat</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-border/50 p-4">
        <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
          <Info className="h-4 w-4 text-muted-foreground" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-foreground">v1.0.5-stable</span>
            <span className="text-[9px] text-muted-foreground">Region: Aggregated</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}