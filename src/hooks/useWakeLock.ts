import { useEffect, useState } from 'react';

type WakeLockStatus = 'off' | 'unsupported' | 'pending' | 'active' | 'released';

export function useWakeLock(enabled: boolean): WakeLockStatus {
  const supported = typeof navigator !== 'undefined' && Boolean(navigator.wakeLock);
  const [status, setStatus] = useState<WakeLockStatus>('pending');

  useEffect(() => {
    if (!enabled || !supported) return;
    let disposed = false;
    let requesting = false;
    let lock: WakeLockSentinel | undefined;

    const onRelease = () => {
      lock = undefined;
      if (!disposed) setStatus('released');
    };

    const acquire = async () => {
      if (disposed || requesting || lock || document.visibilityState !== 'visible') return;
      requesting = true;
      setStatus('pending');
      try {
        const next = await navigator.wakeLock?.request('screen');
        if (!next) return;
        if (disposed || document.visibilityState !== 'visible') {
          await next.release();
          if (!disposed) setStatus('released');
          return;
        }
        if (next.released) {
          setStatus('released');
          return;
        }
        lock = next;
        lock.addEventListener('release', onRelease, { once: true });
        setStatus('active');
      } catch {
        if (!disposed) setStatus('released');
      } finally {
        requesting = false;
      }
    };

    const release = () => {
      if (!lock) return;
      lock.removeEventListener('release', onRelease);
      if (!lock.released) void lock.release().catch(() => {});
      lock = undefined;
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (lock?.released) release();
        void acquire();
      } else {
        release();
        setStatus('released');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    void acquire();
    return () => {
      disposed = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      release();
    };
  }, [enabled, supported]);

  if (!supported) return 'unsupported';
  return enabled ? status : 'off';
}
