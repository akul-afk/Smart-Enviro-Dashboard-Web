'use client';

import { usePathname } from 'next/navigation';
import Sidebar from "@/shared/components/layout/Sidebar";
import { UserProvider } from "@/context/UserContext";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Define pages that shouldn't show the sidebar
  const isAuthPage = pathname === '/login' || pathname === '/start';

  return (
    <UserProvider>
      <div className="app-layout">
        {!isAuthPage && <Sidebar />}
        <div className={isAuthPage ? "full-content" : "main-content"}>
          {children}
        </div>
      </div>
    </UserProvider>
  );
}
