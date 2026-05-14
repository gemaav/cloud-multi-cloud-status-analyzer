import React from "react";
import { LayoutDashboard, Server, Info, ShieldCheck, MessagesSquare, Activity } from "lucide-react";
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
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-emerald-500 shadow-lg shadow-blue-500/20">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black uppercase tracking-tighter text-foreground leading-none">Cirsa Cloud</span>
            <span className="text-[14px] font-bold text-primary leading-tight">NOC Dashboard</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Global Ops</SidebarGroupLabel>
          <SidebarMenu className="px-2 mt-2">
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/"} tooltip="NOC Overview">
                <Link to="/" className="flex items-center gap-3 py-6">
                  <LayoutDashboard className="size-5" />
                  <span className="font-semibold tracking-tight">NOC Overview</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/services"} tooltip="Service Registry">
                <Link to="/services" className="flex items-center gap-3 py-6">
                  <Server className="size-5" />
                  <span className="font-semibold tracking-tight">Service Registry</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/chat"} tooltip="NOC Assistant">
                <Link to="/chat" className="flex items-center gap-3 py-6">
                  <MessagesSquare className="size-5" />
                  <span className="font-semibold tracking-tight">NOC Assistant</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-border/50 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3 border border-border/30">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-foreground uppercase">NOC v1.2.0</span>
            <span className="text-[9px] font-medium text-muted-foreground">All Systems Aggregated</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}