import { redirect } from 'next/navigation';
import { DECK_WEEKS } from '@/content/apunteak';

/** The «Apunte bisualak» section: straight to the first topic that has its deck (13 for now). */
export default function ApunteakPage() {
  redirect(`/apunteak/${DECK_WEEKS[0]}`);
}
