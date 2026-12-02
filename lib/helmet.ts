// Single place that imports react-helmet-async.
//
// A plain named import can throw a hard SyntaxError under some Node ESM/CJS interop
// setups, and on newer Node versions (seen on Node 26 + tsx in the Vercel prerender
// step) the namespace import can expose the package only via `.default`, leaving
// `Helmet` / `HelmetProvider` undefined ("Element type is invalid ... got: undefined").
// This resolves the exports from whichever shape the loader hands us.
import * as HelmetAsyncNS from 'react-helmet-async';

const ns: any = HelmetAsyncNS;
const mod: any = ns.Helmet && ns.HelmetProvider ? ns : (ns.default ?? ns);

export const Helmet = mod.Helmet as typeof HelmetAsyncNS.Helmet;
export const HelmetProvider = mod.HelmetProvider as typeof HelmetAsyncNS.HelmetProvider;

if (!Helmet || !HelmetProvider) {
  throw new Error('react-helmet-async: could not resolve Helmet/HelmetProvider exports');
}
