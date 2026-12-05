import React from 'react';

/** Bold white subtitle with black outline; keywords in warm yellow. Max two lines, kept in the safe zone. */
export const Subtitle: React.FC<{words: string[]; keys?: string[]; active?: number; y?: number}> = ({words, keys = [], active = -1, y = 1420}) => (
  <div style={{position: 'absolute', left: 90, right: 150, top: y, textAlign: 'center', fontFamily: 'Arial Black, Arial, Helvetica, sans-serif', fontWeight: 900, fontSize: 62, lineHeight: 1.15}}>
    {words.map((w, i) => {
      const key = keys.some((k) => w.toLowerCase().startsWith(k));
      return (
        <span
          key={i}
          style={{
            color: key ? '#F2C14E' : '#ffffff',
            WebkitTextStroke: '10px #000',
            paintOrder: 'stroke fill',
            display: 'inline-block',
            margin: '0 8px',
            transform: i === active ? 'scale(1.08)' : undefined,
          }}
        >
          {w}
        </span>
      );
    })}
  </div>
);
