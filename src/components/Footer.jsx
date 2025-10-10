export default function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '1rem', background: '#f4f4f4' }}>
      <p>Built by <strong>Amahle Seteni</strong> for African SMEs</p>
      <p>© {new Date().getFullYear()} Cloud Quote</p>
    </footer>
  );
}