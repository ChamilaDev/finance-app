// How the app inside the Showcase's phone frame tells the page around it which screen it's on.
import { isEmbed } from '@/lib/device'

const TYPE = 'fathom:screen'

/** Called by the app on every screen change. Does nothing outside the phone frame. */
export function reportScreen(pathname: string): void {
  if (isEmbed() && window.parent !== window) {
    window.parent.postMessage({ type: TYPE, pathname }, window.location.origin)
  }
}

/** Called by the Showcase. Returns the unsubscribe function. */
export function onScreenChange(listener: (pathname: string) => void): () => void {
  const receive = (event: MessageEvent) => {
    if (event.origin === window.location.origin && event.data?.type === TYPE) listener(event.data.pathname)
  }
  window.addEventListener('message', receive)
  return () => window.removeEventListener('message', receive)
}
