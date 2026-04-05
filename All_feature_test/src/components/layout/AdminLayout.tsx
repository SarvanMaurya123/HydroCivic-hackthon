import React from "react";
import AdminSideBar from "./AdminSideBar";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container/20">
      <AdminSideBar />
      <div className="lg:ml-64 min-h-screen flex flex-col">
        <main className="flex-grow">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
