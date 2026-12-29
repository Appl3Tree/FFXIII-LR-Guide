import { useSyncExternalStore } from 'react';
import { DEFAULT_COMPANION, getCompanion, subscribeCompanion } from '../lib/companionStorage';

const getServerCompanion = () => DEFAULT_COMPANION;
const getServerPlaystyle = () => DEFAULT_COMPANION.playstyle;
const getPlaystyle = () => getCompanion().playstyle;

export function useCompanion() {
  return useSyncExternalStore(subscribeCompanion, getCompanion, getServerCompanion);
}

export function usePlaystyle() {
  return useSyncExternalStore(subscribeCompanion, getPlaystyle, getServerPlaystyle);
}
