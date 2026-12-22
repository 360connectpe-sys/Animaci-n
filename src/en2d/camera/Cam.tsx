import React, {createContext, useContext} from 'react';
/** Physical 2.5D camera: x,y = world point at frame centre on the character plane; z = zoom; r = roll. */
export type CamT = {x: number; y: number; z: number; r?: number};
const Ctx = createContext<CamT>({x: 960, y: 540, z: 1});
export const Cam: React.FC<Partial<CamT> & {children: React.ReactNode}> = ({x = 960, y = 540, z = 1, r = 0, children}) => (
  <Ctx.Provider value={{x, y, z, r}}>
    <g transform={`rotate(${r} 960 540)`}>{children}</g>
  </Ctx.Provider>
);
/** d: 0 = infinity, 1 = character plane, >1 = foreground */
export const L: React.FC<{d?: number; children: React.ReactNode; o?: number}> = ({d = 1, children, o}) => {
  const c = useContext(Ctx);
  const s = Math.max(0.2, 1 + (c.z - 1) * d);
  return <g opacity={o} transform={`translate(960 540) scale(${s}) translate(${-960 - (c.x - 960) * d} ${-540 - (c.y - 540) * d})`}>{children}</g>;
};
