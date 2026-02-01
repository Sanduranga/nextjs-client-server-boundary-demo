export default function ImportedChild() {
  console.log("[CLIENT] Rendering: ImportedChild (Imported inside client)");

  return (
    <div style={{ border: '1px solid red', margin: '10px 0' }}>
      <p>I am an <strong>Imported Child</strong>.</p>
      <p>I became a Client Component automatically!</p>
    </div>
  );
}