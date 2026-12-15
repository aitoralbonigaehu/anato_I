import { ARCH, ARCH_DEEP } from '@/components/scenes/week17/arch-colors';
import { G16 } from '@/components/scenes/week16/tones';

/**
 * Topic 21 (the ear, id 23): one colour code for the whole topic, embryo to adult, in every model.
 *
 * - The otic vesicle and the membranous labyrinth it becomes: the utricular part and its derivatives (utricle,
 *   semicircular canals) teal-blue, the saccular part and the saccule violet, the cochlear duct (from the saccule)
 *   magenta as the notes' cochlea figures, the endolymphatic appendage, duct and sac green.
 * - The fluids: endolymph pale blue (inside the membranous labyrinth), perilymph pale yellow (between the two).
 * - The ossicles wear their arch's colour (topics 17–18): malleus and incus arch I orange, stapes arch II blue.
 * - Germ layers as in topics 4 and 18: surface ectoderm light blue, neural tube blue, crest teal, endoderm yellow.
 *
 * The 3D layer shows a colour much darker than its hex reads (about hex^2.2): grounds are chosen by the pixels.
 */
export const C23 = {
  vesicle: '#6aa6ee',
  vesicleDeep: '#1d4a86',
  utricle: '#3fb6cf',
  utricleDeep: '#0f5463',
  saccule: '#8f86ee',
  sacculeDeep: '#3a3184',
  cochlea: '#de5aa6',
  cochleaDeep: '#7a1a52',
  endoDuct: '#8fcf8a',
  endoDuctDeep: '#2c6a2a',
  endolymph: '#a9e3ff',
  endolymphDeep: '#3a7ea0',
  perilymph: '#f6e49a',
  perilymphDeep: '#8a7426',
  bone: '#efe6d2',
  boneDeep: '#8a7d62',
  cartilage: '#cfe3e8',
  cartilageDeep: '#5c7a82',
  ganglion: '#f2c04e',
  ganglionDeep: '#7a5a10',
  nerve: '#f4d35e',
  nerveDeep: '#7a6210',
  /** The vestibular (balance) and cochlear (hearing) components of the VIII nerve. */
  vestib: '#5ec2a4',
  vestibDeep: '#17604c',
  cochNerve: '#f29a4a',
  cochNerveDeep: '#7a3e10',
  hair: '#f07a6a',
  hairDeep: '#7a2418',
  cupula: '#d9ecf7',
  otolith: '#fbfbf2',
  /** Germ layers (topics 4, 18). */
  ecto: '#7aa7f5',
  ectoDeep: '#2a4f8e',
  tube: '#3a5fd9',
  tubeDeep: '#162a6e',
  crest: '#2dd4bf',
  crestDeep: '#0d5c52',
  endo: '#e8c840',
  endoDeep: '#7a6410',
  meso: '#e58a6a',
  mesoDeep: '#7a2e1a',
  notochord: '#9aa6b8',
  /** Arches and their ossicles. */
  archI: ARCH.i,
  archIDeep: ARCH_DEEP.i,
  archII: ARCH.ii,
  archIIDeep: ARCH_DEEP.ii,
  /** The three parts of the ear, as the introduction colours them. */
  outer: '#f0a868',
  outerDeep: '#80461a',
  middle: '#e8c840',
  middleDeep: '#7a6410',
  inner: '#3fb6cf',
  innerDeep: '#0f5463',
  /** The auricle's skin and cartilage. */
  skin: '#f0cdb9',
  skinDeep: '#9a6b55',
  air: '#bfe6ff',
  sound: '#ffd86a',
  soundDeep: '#8a6a10',
} as const;

/** The ground: the body every model is cut from (topic 16's tones), light enough to be a ground. */
export const G23 = {
  cut: G16.cut,
  cutDeep: G16.cutDeep,
  wall: G16.wall,
  wallDeep: G16.wallDeep,
  cavity: G16.cavity,
  cavityDeep: G16.cavityDeep,
  mes: '#e6d3c6',
  mesDeep: '#8e7466',
  bone: '#e8dcc4',
  boneDeep: '#857559',
} as const;
