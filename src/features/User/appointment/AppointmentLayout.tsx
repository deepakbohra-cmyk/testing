import React from "react";

interface AppointmentLayoutProps {
  children: React.ReactNode;
}

export default function AppointmentLayout({ children }: AppointmentLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-cover bg-center">
      <div className="relative z-10 flex flex-col min-h-screen">
        <main className="flex-grow flex items-center justify-center">
          {children}
        </main>
      </div>
    </div>
  );
}