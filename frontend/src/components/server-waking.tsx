// "Waking up the server" note: shown while any API request has taken more than a few seconds, which on
// Render's free plan almost always means the API was asleep and is booting (see api/client.ts).
import { useSyncExternalStore } from 'react';
import { serverWaking } from '../api/client';

export function ServerWaking() {
  const waking = useSyncExternalStore(serverWaking.subscribe, serverWaking.get);
  if (!waking) return null;
  return (
    <div role="status" aria-live="polite"
      className="fixed inset-x-0 bottom-[calc(var(--tabbar)+0.75rem)] z-50 mx-auto flex w-fit max-w-[92vw] items-center gap-2.5 rounded-full border border-line bg-surface/95 px-4 py-2.5 text-sm text-ink shadow-lift backdrop-blur md:bottom-4">
      <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" aria-hidden />
      Waking up the server. After a quiet spell this can take up to a minute.
    </div>
  );
}
