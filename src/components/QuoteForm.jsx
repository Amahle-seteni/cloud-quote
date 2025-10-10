import React, { useState } from 'react';
import { getCloudQuotes } from '../services/pricingService';

export default function QuoteForm() {
  const [input, setInput] = useState({ cpu: 1, ram: 1, storage: 10, isUrgent: false });
  const [quotes, setQuotes] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInput({ ...input, [name]: type === 'checkbox' ? checked : Number(value) });
  };

  const generateQuotes = () => {
    const results = getCloudQuotes(input);
    setQuotes(results);
  };

  return (
    <div>
      <h2>Instant Cloud Quote</h2>
      <input name="cpu" type="number" value={input.cpu} onChange={handleChange} placeholder="CPU Units" />
      <input name="ram" type="number" value={input.ram} onChange={handleChange} placeholder="RAM (GB)" />
      <input name="storage" type="number" value={input.storage} onChange={handleChange} placeholder="Storage (GB)" />
      <label>
        <input name="isUrgent" type="checkbox" checked={input.isUrgent} onChange={handleChange} />
        Urgent?
      </label>
      <button onClick={generateQuotes}>Generate</button>

      <ul>
        {quotes.map((q) => (
          <li key={q.provider}>
            <strong>{q.provider}</strong>: R {q.cost.toFixed(2)} — {q.details}
          </li>
        ))}
      </ul>
    </div>
  );
}