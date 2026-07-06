"use client";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

interface DashboardShellProps {
  children: React.ReactNode;
  onSearch?: (value: string) => void;
  searchValue?: string;
}

export function DashboardShell({
  children,
  onSearch,
  searchValue,
}: DashboardShellProps) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <Navbar onSearch={onSearch} searchValue={searchValue} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
