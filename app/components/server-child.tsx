export default function ServerChild() {
  console.log("[SERVER] Rendering: ServerChild (Passed as children)");

  return (
    <div style={{ border: '1px solid green', margin: '10px 0' }}>
      <p>I am a <strong>Server Component</strong>.</p>
      <p>Check your Terminal to see my log!</p>
    </div>
  );
}