import React, { useState } from 'react';

const EpisodeList = ({ title, episodeCount, urlPrefix }) => {
  const [search, setSearch] = useState('');
  const episodes = Array.from({ length: episodeCount }, (_, i) => i + 1);

  const filtered = search
    ? episodes.filter(ep => ep.toString() === search)
    : episodes;

  return (
    <div className="p-4">
      <h2 className="text-center text-2xl font-bold mb-4">{title}</h2>
      <input
        type="number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="חפש פרק..."
        className="border p-2 rounded mb-4 w-full md:w-1/3"
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map((ep) => (
          <div key={ep} className="border p-3 rounded shadow text-center">
            <h4 className="font-bold mb-2">פרק {ep}</h4>
            <a
              href={`${urlPrefix}${ep}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              לצפייה
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EpisodeList;
