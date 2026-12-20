import { useState } from 'react';

export default function InfoTooltip({ texto, label = '?' }) {
  const [visivel, setVisivel] = useState(false);

  return (
    <span
      className="tooltip-wrapper"
      onMouseEnter={() => setVisivel(true)}
      onMouseLeave={() => setVisivel(false)}
    >
      <button
        type="button"
        className="tooltip-trigger"
        onClick={(e) => {
          e.stopPropagation();
          setVisivel((atual) => !atual);
        }}
        aria-label={`Mais informações: ${texto}`}
      >
        {label}
      </button>

      {visivel && (
        <span className="tooltip-box" role="tooltip">
          {texto}
        </span>
      )}
    </span>
  );
}