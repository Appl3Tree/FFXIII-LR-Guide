import type { KeyboardEvent, MutableRefObject } from 'react';

export function handleTabListKeyDown(
  e: KeyboardEvent<HTMLButtonElement>,
  currentIndex: number,
  count: number,
  onSelectIndex: (nextIndex: number) => void,
  buttonRefs: MutableRefObject<Array<HTMLButtonElement | null>>,
): void {
  if (count <= 0 || e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;

  let nextIndex: number | null = null;
  if (e.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % count;
  } else if (e.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + count) % count;
  } else if (e.key === 'Home') {
    nextIndex = 0;
  } else if (e.key === 'End') {
    nextIndex = count - 1;
  }

  if (nextIndex === null) return;
  e.preventDefault();
  onSelectIndex(nextIndex);
  buttonRefs.current[nextIndex]?.focus();
}
