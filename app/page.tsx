import ClientWrapper from "./components/client-wrapper";
import ServerChild from "./components/server-child";

export default function Page() {
  console.log("🌍 [SERVER] Rendering: Page (The parent)");

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Client vs Server Boundary Demo</h1>
      
      {/* Scenario: ServerChild is passed as a prop to a Client Component */}
      <ClientWrapper>
        <ServerChild />
      </ClientWrapper>
    </main>
  );
}