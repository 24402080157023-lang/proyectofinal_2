"use client";

import { X } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";

export interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-label="Cerrar menú"
        onClick={onClose}
      />
      <div className="absolute left-0 top-0 flex h-full w-[min(280px,100%)] max-w-full shadow-xl animate-in slide-in-from-left duration-200">
        <Sidebar onNavigate={onClose} />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-3 rounded-lg bg-gray-900 p-2 text-gray-300 hover:text-white"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
