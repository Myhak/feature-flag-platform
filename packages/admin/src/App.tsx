import { useState, useEffect } from 'react';

function App() {
  const [flags, setFlags] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [variants, setVariants] = useState('off,on'); // comma-separated

  useEffect(() => {
    fetch('/api/flags/active')
      .then(res => res.json())
      .then(setFlags)
      .catch(err => console.error('Failed to load flags:', err));
  }, []);

  const createFlag = async () => {
    if (!name.trim()) return;
    const variantArray = variants.split(',').map(v => v.trim()).filter(v => v);

    const payload = {
      id: crypto.randomUUID(),
      name,
      variants: variantArray,
      enabled: true,
    };

    try {
      await fetch('/api/flags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      // Обновить список
      const res = await fetch('/api/flags/active');
      const updated = await res.json();
      setFlags(updated);
      setName('');
      setVariants('off,on');
    } catch (err) {
      alert('Failed to create flag');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Feature Flag Admin</h1>

      <div style={{ marginBottom: '20px' }}>
        <h2>Create New Flag</h2>
        <div>
          <label>Flag name:</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. dark_mode"
            style={{ display: 'block', width: '300px', padding: '5px', marginBottom: '10px' }}
          />
        </div>
        <div>
          <label>Variants (comma-separated):</label>
          <input
            value={variants}
            onChange={e => setVariants(e.target.value)}
            placeholder='e.g. "off, on"'
            style={{ display: 'block', width: '300px', padding: '5px' }}
          />
        </div>
        <button
          onClick={createFlag}
          style={{ marginTop: '10px', padding: '6px 12px' }}
        >
          Create Flag
        </button>
      </div>

      <div>
        <h2>Active Flags</h2>
        {flags.length === 0 ? (
          <p>No flags yet</p>
        ) : (
          <ul>
            {flags.map(f => (
              <li key={f.id}>
                <strong>{f.name}</strong>: [{f.variants.join(', ')}]
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;