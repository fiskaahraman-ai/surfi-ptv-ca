import { Table } from './Blocks';
import { guides } from '@/data/guides';

// Device compatibility table built from the guide data, so every row links to its steps.
export default function DevTable() {
  const rows = guides.map((g) => [`[${g.devAnchor.charAt(0).toUpperCase() + g.devAnchor.slice(1)}](/setup/${g.slug}/)`, g.devNote, g.key === 'mag' ? 'Portal address saved in settings' : g.key === 'windows' || g.key === 'mac' ? 'VLC with an M3U link' : 'Player app with Xtream Codes or M3U']);
  return <Table caption="Ten screens and the login type each one uses" head={['Device', 'Models', 'How you sign in']} rows={rows} />;
}
