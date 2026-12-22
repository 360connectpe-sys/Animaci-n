import type {Look} from './Char';
/** Reparto. Cada ficha se reutiliza sin cambios en todas sus apariciones. */
const L = (o: Look) => o;
export const PRES = L({id: 'pres', skin: '#FFF6E6', hair: 'part', hc: '#15142A', outfit: 'jacket', c1: '#1B4F68', c2: '#FFFDF6', pants: '#33344E', seed: 3});
export const PRES_OLD = L({...PRES, id: 'presold', hair: 'part', hc: '#E4E2EA', glasses: true, wrinkles: true, seed: 3});
export const PRES_MID = L({...PRES, id: 'presmid', hc: '#7d7a8c', wrinkles: true});
export const DAU = L({id: 'dau', skin: '#FFF0DA', hair: 'long', hc: '#2A1D35', outfit: 'dress', c1: '#8B5CF0', c2: '#FFD34E', pants: '#33344E', seed: 15, lash: true, h: 0.95});
export const KID = L({id: 'kid', skin: '#FFF6E6', hair: 'part', hc: '#15142A', outfit: 'tee', c1: '#2F6BE8', c2: '#1D4DB8', pants: '#33344E', seed: 21, h: 0.68});
// Brasil 2005
export const BIA = L({id: 'bia', skin: '#E9B98C', hair: 'bun', hc: '#3A211B', outfit: 'blouse', c1: '#FFF3DF', c2: '#FFFFFF', c3: '#43B982', pants: '#274B5C', seed: 5, lash: true});
export const RUI = L({id: 'rui', skin: '#F6D3AC', hair: 'side', hc: '#4A2C1C', outfit: 'shirt', c1: '#CFE7F5', c2: '#FFFFFF', c3: '#D97854', pants: '#3B4461', seed: 8, h: 1.04});
export const GER = L({id: 'ger', skin: '#C98E62', hair: 'bald', hc: '#4c4550', outfit: 'suit', c1: '#4B5877', c2: '#fff', c3: '#429B70', pants: '#3B4461', seed: 11, w: 63, glasses: true});
export const VEC = L({id: 'vec', skin: '#B87A4E', hair: 'curly', hc: '#241513', outfit: 'dress', c1: '#FF7A59', c2: '#FFE0A3', pants: '#5c3a2e', seed: 13, lash: true, h: 0.96});
export const VEC2 = L({id: 'vec2', skin: '#F0C497', hair: 'grey', hc: '#D9D6DE', outfit: 'polo', c1: '#55A8D8', c2: '#FFFFFF', pants: '#6B5B4B', seed: 17, mous: true, h: 0.94});
export const EMP = L({id: 'emp', skin: '#DDA374', hair: 'cap', hc: '#2FA36B', outfit: 'overall', c1: '#3E7D5C', c2: '#FFE7BE', pants: '#2F5B46', seed: 19});
export const B1 = L({id: 'b1', skin: '#D39A6B', hair: 'cap', hc: '#C96B3F', outfit: 'tee', c1: '#8C6A4F', c2: '#6E503B', pants: '#46394A', shoes: '#7b5a41', seed: 23});
export const B2 = L({id: 'b2', skin: '#F2C79C', hair: 'short', hc: '#2b1c18', outfit: 'overall', c1: '#5A6488', c2: '#B9A58C', pants: '#4c5577', shoes: '#7b5a41', seed: 27, beard: true, w: 62});
export const INV = L({id: 'inv', skin: '#E0AE80', hair: 'wave', hc: '#4B2B1D', outfit: 'suit', c1: '#6A5140', c2: '#fff', c3: '#205A70', pants: '#4a3a30', seed: 31, lash: true});
export const POL = L({id: 'pol', skin: '#A9714B', hair: 'cap', hc: '#20304E', outfit: 'uniform', c1: '#3C4E78', c2: '#50649a', c3: '#fff', pants: '#25304d', shoes: '#26222e', seed: 33, h: 1.05});
// Bagdad
export const SAMI = L({id: 'sami', skin: '#E2B184', hair: 'short', hc: '#1E1718', outfit: 'shirt', c1: '#F3ECDD', c2: '#FFFFFF', c3: '#205A70', pants: '#56504a', shoes: '#5b3a28', seed: 37, mous: true});
export const NOUR = L({id: 'nour', skin: '#F1CBA2', hair: 'hijab', hc: '#4A9DA1', outfit: 'blouse', c1: '#EAD6B4', c2: '#F7EBD3', c3: '#B76E4C', pants: '#3D4F60', seed: 41, lash: true, h: 0.95});
export const TARIQ = L({id: 'tariq', skin: '#CB9466', hair: 'grey', hc: '#B9B4B8', outfit: 'vest', c1: '#8B4E38', c2: '#F2E2C2', pants: '#4b4038', shoes: '#4a3326', seed: 43, beard: true, w: 62});
export const LAYLA = L({id: 'layla', skin: '#E8BC92', hair: 'long', hc: '#3A2320', outfit: 'suit', c1: '#205A70', c2: '#fff', c3: '#F0B85B', pants: '#22414f', seed: 47, lash: true});
export const HASS = L({id: 'hass', skin: '#D8A273', hair: 'side', hc: '#2A2021', outfit: 'vest', c1: '#63775F', c2: '#F1E6CC', pants: '#4b4a3e', shoes: '#4a3326', seed: 53, glasses: true, h: 1.03});
export const YUS = L({id: 'yus', skin: '#C58D60', hair: 'wave', hc: '#1d1515', outfit: 'overall', c1: '#6C5A48', c2: '#D9C49A', pants: '#54463a', shoes: '#4a3326', seed: 59});
export const DRV = L({id: 'drv', skin: '#E0AF82', hair: 'cap', hc: '#8A6B3E', outfit: 'polo', c1: '#A95A3E', c2: '#E9CFA4', pants: '#4a4038', shoes: '#4a3326', seed: 61, mous: true});
export const CAST = [PRES, BIA, RUI, GER, VEC, VEC2, EMP, B1, B2, INV, POL, SAMI, NOUR, TARIQ, LAYLA, HASS, YUS, DRV, DAU, KID];
