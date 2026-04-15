import React from "react";
import NotificationList from "@/components/notifications/NotificationList";
import SideNavBar from "@/components/layout/SideNavBar";

const NotificationsPage = () => {
  return (
    <div className="bg-surface text-on-surface flex min-h-screen antialiased font-body">
      {/* SideNavBar */}
      <SideNavBar persona="elena" />

      {/* Main Canvas */}
      <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* TopNavBar */}
        <header className="flex items-center justify-between w-full px-8 py-4 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 fixed top-0 left-0 right-0 z-30 lg:left-64 lg:w-[calc(100%-16rem)]">
          <div className="flex items-center bg-surface-container-low rounded-xl px-4 py-2 w-96 opacity-80 hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-stone-400 text-xl">
              search
            </span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder-stone-400 ml-2"
              placeholder="Search activities..."
              type="text"
            />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-stone-500 hover:text-green-600 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
            </button>
            <button className="text-stone-500 hover:text-green-600 transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-stone-200">
              <img
                alt="User Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ5VLaHZrKr6hhFbQ16Gz_b6hbAYQIvVrIT90XBN-8H2Kc7uKG8w01EnTsTmY3RUJWztxDcMFUNlKPmJZu1OJjWu_LiwPMUhlI1gB1DhEDhKZa-b4mdCmUW6HiX7k8GAeY3sYJm1wVQxLJpfQ3Ol5Tj3tXmbH3Kz51QYdmy0hZLzwXLSjwzocS-kY755eYvzCSQHjq8TUK5RZ2zP3JTeaI6zSg0l_Z_WB-n-pyJdrCFbVgfM3DAVsb49tPEGyMcegWmWrgifn6XrM"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <section className="mt-20 px-8 py-12 max-w-5xl mx-auto w-full">
          <header className="mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">
              Notifications
            </h1>
            <p className="text-on-surface-variant max-w-2xl font-body">
              Stay updated with real-time infrastructure alerts, maintenance
              reports, and civic rewards.
            </p>
          </header>

          <NotificationList />
        </section>
      </main>
    </div>
  );
};

export default NotificationsPage;
