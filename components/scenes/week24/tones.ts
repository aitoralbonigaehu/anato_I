import { G16 } from '@/components/scenes/week16/tones';

/**
 * Topic 22 (the eye, id 24): one colour code for the whole topic, embryo to adult, in every model.
 *
 * - Origins as the notes list them (1/p7–p14): the optic vesicle and cup and all the retina from the diencephalon's
 *   neuroectoderm (neural blue-violet; the cup's outer layer turning brown as it gains pigment, the inner layer
 *   lilac as the notes' figures draw it); the lens from the surface ectoderm (light blue, as the notes' figure);
 *   sclera, cornea, choroid from neural crest and mesenchyme (warm tones).
 * - The adult globe's three layers: retina lilac, choroid (uvea) deep red (it is vascular), sclera white.
 * - The chambers as the notes' figure: anterior green, posterior yellow; the vitreous a pale grey-blue jelly.
 * - Blood: the hyaloid artery and the central artery red, the central vein blue.
 *
 * The 3D layer shows a colour much darker than its hex reads (about hex^2.2): grounds are chosen by the pixels.
 */
export const C24 = {
  neural: '#5b6ee8',
  neuralDeep: '#1f2a7a',
  retina: '#b48be8',
  retinaDeep: '#4a2a86',
  pigment: '#8a5a3a',
  pigmentDeep: '#3a200e',
  lens: '#8cc8ff',
  lensDeep: '#2a5a8a',
  fibre: '#cfe8ff',
  ecto: '#7aa7f5',
  ectoDeep: '#2a4f8e',
  crest: '#2dd4bf',
  crestDeep: '#0d5c52',
  mes: '#e6d3c6',
  mesDeep: '#8e7466',
  sclera: '#f4f1ea',
  scleraDeep: '#8a857a',
  cornea: '#d6f0f6',
  corneaDeep: '#5a8a96',
  choroid: '#c2504a',
  choroidDeep: '#5a1814',
  ciliary: '#d87a5a',
  ciliaryDeep: '#6a2a16',
  iris: '#5a8ad0',
  irisDeep: '#1a3a6a',
  ligament: '#efe2b8',
  ant: '#7ed492',
  antDeep: '#256a36',
  post: '#f2d55a',
  postDeep: '#7a6410',
  vitreous: '#dfe8f0',
  vitreousDeep: '#7a8a9a',
  artery: '#e0443a',
  arteryDeep: '#6a1410',
  vein: '#4a6ae0',
  veinDeep: '#1a2a6a',
  nerve: '#f4d35e',
  nerveDeep: '#7a6210',
  ganglion: '#f2a04e',
  ganglionDeep: '#7a4210',
  bipolar: '#e8c86a',
  rod: '#9aa6b8',
  cone: '#e8607a',
  light: '#fff6b0',
  lightDeep: '#8a7a20',
  skin: '#f0cdb9',
  skinDeep: '#9a6b55',
  aqueous: '#bfe9ff',
} as const;

export const G24 = {
  cut: G16.cut,
  cutDeep: G16.cutDeep,
  cavity: G16.cavity,
  cavityDeep: G16.cavityDeep,
  mes: '#e6d3c6',
  mesDeep: '#8e7466',
} as const;
