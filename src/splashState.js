// Module-scope flag: persists for the life of the app session (resets on a
// real page reload), so the splash plays at most once per visit — only when
// the very first page the site loads on is Home, never on later client-side
// navigation into Home from another route.
let played = window.location.pathname !== '/';

export function splashAlreadyPlayed() {
  return played;
}

export function markSplashPlayed() {
  played = true;
}
