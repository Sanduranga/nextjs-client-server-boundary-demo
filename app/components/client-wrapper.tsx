"use client";

import ImportedChild from "./imported-child";


export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  console.log("[CLIENT] Rendering: ClientWrapper");

  return (
    <div style={{ border: '2px solid blue', padding: '1rem', marginTop: '1rem' }}>
      <h2>Client Wrapper</h2>
      
      {/* This was passed as a prop, it stays Server! */}
      {children}

      {/* This was imported inside normally as a child component, Since here ClientWrapper parent is Client component, This should also be a Client! */}
      <ImportedChild />
    </div>
  );
}