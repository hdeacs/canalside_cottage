import type { ImageMetadata } from 'astro';

import hero from '../../photos/01-hero-cottage-from-courtyard.png';
import patio from '../../photos/02-cottage-front-patio.png';
import living from '../../photos/04-living-room-towards-kitchen.png';
import kitchen from '../../photos/07-kitchen.png';
import double from '../../photos/09-bedroom-double.png';
import twin from '../../photos/10-bedroom-twin.png';
import gate from '../../photos/13-garden-gate-to-towpath.png';
import narrowboat from '../../photos/14-canal-narrowboat.png';
import avenue from '../../photos/18-tree-avenue.png';
import gardens from '../../photos/19-gardens-lawn-trees.png';

export const photos = { hero, patio, living, kitchen, double, twin, gate, narrowboat, avenue, gardens };

// Optional photos the host adds later. Drop a file with the right name into
// photos/ (jpg, jpeg, png or webp) and it replaces the dashed placeholder.
const optional = import.meta.glob<ImageMetadata>('../../photos/station-*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

export function optionalPhoto(name: string): ImageMetadata | null {
  const key = Object.keys(optional).find((k) => k.split('/').pop()!.replace(/\.\w+$/, '') === name);
  return key ? optional[key] : null;
}
