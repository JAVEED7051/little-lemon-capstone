// components/About.jsx
export default function About() {
  return (
    <section style={{ padding: '40px', display: 'flex', gap: '20px' }}>
      <div>
        <h2>Little Lemon</h2>
        <p>Chicago</p>
        <p>This is where the story of Little Lemon is told. [Placeholder for text]</p>
      </div>
      <div style={{ display: 'flex' }}>
        <div style={{ width: '150px', height: '150px', background: '#ddd' }}>Image 1</div>
        <div style={{ width: '150px', height: '150px', background: '#ccc' }}>Image 2</div>
      </div>
    </section>
  );
}