export type LocalPassage = {
  topic: number;
  session: number;
  page: number;
  time: string;
  text: string;
};

// Only the reviewed 26-session export is compatible with the lecture links.
const bytes = 1_053_523;
const sha256 = '944d745d03f6412e3d560ca72e11fb825817a75128087e84cb9475162ee14d72';
const mismatch = 'Hautatu EnbrioAtlasen 26 transkripzioen jatorrizko JSON fitxategia.';

export async function readLocalTranscript(file: File): Promise<LocalPassage[]> {
  if (file.size !== bytes) throw new Error(mismatch);
  if (!globalThis.crypto?.subtle) {
    throw new Error('Ireki EnbrioAtlas HTTPS bidez fitxategia egiaztatzeko.');
  }
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  if (hash !== sha256) throw new Error(mismatch);
  return JSON.parse(new TextDecoder().decode(buffer)) as LocalPassage[];
}
