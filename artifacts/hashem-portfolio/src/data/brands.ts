import damen from '@/assets/brands/damen.svg?raw';
import rasd from '@/assets/brands/rasd.svg?raw';
import insutech from '@/assets/brands/insutech.svg?raw';
import alMajed from '@/assets/brands/al-majed-oud.svg?raw';
import amana from '@/assets/brands/amana.svg?raw';
import webkeyz from '@/assets/brands/unidentified-a.svg?raw';
import deraya from '@/assets/brands/unidentified-b.svg?raw';
import wss from '@/assets/brands/unidentified-c.svg?raw';

export interface Brand {
  id: string;
  name: string;
  logo: string;
  logoLight: string;
}

/** Keep the supplied artwork; adapt white lettering and lime contrast for light surfaces. */
function brand(id: string, name: string, svg: string): Brand {
  const url = (source: string) => `data:image/svg+xml,${encodeURIComponent(source)}`;
  return {
    id, name, logo: url(svg),
    logoLight: url(svg.replace(/fill="white"/g, 'fill="#141414"').replace(/#BAD000/gi, '#667300')),
  };
}

/** Only the eight supplied logos, identified by the user's reference image. */
export const brands: Brand[] = [
  brand('damen', 'Damen', damen),
  brand('wss', 'World of System & Software', wss),
  brand('rasd', 'Rasd', rasd),
  brand('makkah', 'Holy Makkah Municipality', amana),
  brand('webkeyz', 'Webkeyz', webkeyz),
  brand('deraya', 'Deraya Insurance Brokerage', deraya),
  brand('insutech', 'Insutech', insutech),
  brand('al-majed', 'Al Majed Oud', alMajed),
];
