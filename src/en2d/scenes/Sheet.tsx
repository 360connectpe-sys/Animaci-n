import React from 'react';
import {Char} from '../characters/Char';
import {CAST} from '../characters/cast';
import {INK} from '../lib/m';
import {Terrace} from '../backgrounds/Bg';
import {Cam} from '../camera/Cam';
export const Sheet: React.FC = () => (<g><rect width={1920} height={1080} fill="#CFC4EE" />{CAST.map((l, i) => <g key={l.id}><Char l={l} x={100 + (i % 10) * 190} y={440 + Math.floor(i / 10) * 520} s={0.9} t={1 + i * 0.3} p={{yaw: [0, 0.4, 0.9, -0.5][i % 4], eye: i % 5 === 0 ? 'arc' : 'open', mouth: (['smile', 'grin', 'o', 'flat', 'smirk', 'frown', 'teeth', 'wavy'] as const)[i % 8]}} /><text x={100 + (i % 10) * 190} y={480 + Math.floor(i / 10) * 520} fontSize={24} textAnchor="middle" fill={INK}>{l.id}</text></g>)}</g>);
export const SheetPres: React.FC = () => (<Cam><Terrace t={1} />{[0, 0.45, 0.95, 0].map((y, i) => <Char key={i} l={CAST[0]} x={300 + i * 430} y={960} s={1.6} t={2} p={{yaw: y, back: i === 3, eye: i ? 'open' : 'arc', brow: [i, 0], hr: i === 1 ? {x: 110, y: -230} : undefined, hrs: 'open'}} />)}</Cam>);
