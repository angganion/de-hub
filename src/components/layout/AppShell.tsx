"use client";

import { useState, createContext, useContext } from "react";
import { Sidebar } from "./Sidebar";
import { cn } from "@/lib/utils";

const SidebarContext = createContext({ collapsed: false, setCollapsed: (_: boolean) => { } });

export const useSidebar = () => useContext(SidebarContext);

export const AppShell = ({ children }: { children: React.ReactNode }) => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <div
                className={cn(
                    "pt-14 md:pt-0 transition-all duration-300 min-h-screen",
                    collapsed ? "md:pl-[60px]" : "md:pl-[220px]"
                )}
            >
                {children}
            </div>
        </SidebarContext.Provider>
    );
};
