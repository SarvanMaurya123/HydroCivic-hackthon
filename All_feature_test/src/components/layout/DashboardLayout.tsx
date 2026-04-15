import React from "react";
import SideNavBar from "./SideNavBar";
import DashboardTopBar from "./DashboardTopBar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/10">
      <SideNavBar />
      <div className="lg:ml-64 min-h-screen flex flex-col">
        <DashboardTopBar />
        <main className="flex-grow">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
