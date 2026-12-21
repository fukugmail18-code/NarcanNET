// The route seen from the driver's seat: Google Street View, stepping from photo to photo along the real
// streets of the demo route (east on Tasker, left on 9th, right on Wharton), with a small road map showing the car.
// It runs only when the site has a Google Maps key (VITE_GOOGLE_MAPS_KEY) and only after the volunteer confirms
// READY2RESPOND, so no visitor's browser talks to Google before then. Without a key the drawn map stays.

/** Corners of the demo route in South Philadelphia, as [lat, lng]. Street View snaps each to the nearest photo. */
export const CORNERS = [
  [39.92985, -75.16318], // S 11th St & Tasker St: the volunteer
  [39.92932, -75.15999], // S 9th St & Tasker St
  [39.93315, -75.15922], // S 9th St & Wharton St
  [39.9338, -75.15595], // S 7th St & Wharton St: the overdose
];

const KEY = import.meta.env?.VITE_GOOGLE_MAPS_KEY ?? '';
export const hasGoogle = () => Boolean(KEY);

let loading = null;
function loadGoogle() {
  if (window.google?.maps?.StreetViewService) return Promise.resolve(window.google.maps);
  loading ??= new Promise((resolve, reject) => {
    window.__narcanMaps = () => resolve(window.google.maps);
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&libraries=geometry&loading=async&callback=__narcanMaps`;
    script.async = true;
    script.onerror = () => reject(new Error('Google Maps did not load'));
    document.head.append(script);
  });
  return loading;
}

/** Which way to turn to face `to` from `from`, in degrees: a compass heading. */
export function headingTo([lat1, lng1], [lat2, lng2]) {
  const r = Math.PI / 180, y = Math.sin((lng2 - lng1) * r) * Math.cos(lat2 * r);
  const x = Math.cos(lat1 * r) * Math.sin(lat2 * r) - Math.sin(lat1 * r) * Math.cos(lat2 * r) * Math.cos((lng2 - lng1) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
}
/** Smallest difference between two headings, 0..180. */
export const turnBetween = (a, b) => Math.abs((((a - b) % 360) + 540) % 360 - 180);

/**
 * Start driving in `box`. Returns { stop() }. Steps to the next Street View photo every `stepMs`,
 * choosing the link that heads closest toward the next corner, until the last corner is reached.
 */
export async function startStreet(box, { stepMs = 1100, onArrive } = {}) {
  const maps = await loadGoogle();
  const ll = ([lat, lng]) => new maps.LatLng(lat, lng);
  box.innerHTML = '<div class="street-view"></div><div class="street-mini"></div>';
  const service = new maps.StreetViewService();
  const { data } = await service.getPanorama({ location: ll(CORNERS[0]), radius: 80, source: maps.StreetViewSource.OUTDOOR });
  const pano = new maps.StreetViewPanorama(box.querySelector('.street-view'), {
    pano: data.location.pano, pov: { heading: headingTo(CORNERS[0], CORNERS[1]), pitch: -4 }, zoom: 0.6,
    addressControl: false, linksControl: false, panControl: false, zoomControl: false, fullscreenControl: false,
    motionTracking: false, motionTrackingControl: false, showRoadLabels: true, clickToGo: false, disableDefaultUI: true,
  });
  const mini = new maps.Map(box.querySelector('.street-mini'), {
    center: ll(CORNERS[1]), zoom: 16, disableDefaultUI: true, gestureHandling: 'none', keyboardShortcuts: false,
  });
  new maps.Polyline({ map: mini, path: CORNERS.map(ll), strokeColor: '#2A8DED', strokeWeight: 5 });
  new maps.Marker({ map: mini, position: ll(CORNERS.at(-1)), icon: { path: maps.SymbolPath.CIRCLE, scale: 7, fillColor: '#FF4F00', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 } });
  const car = new maps.Marker({ map: mini, position: data.location.latLng, icon: { path: maps.SymbolPath.FORWARD_CLOSED_ARROW, scale: 5, fillColor: '#2A8DED', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2, rotation: 0 } });

  let target = 1, timer = 0, stopped = false;
  const distance = (a, b) => maps.geometry.spherical.computeDistanceBetween(a, b);
  const step = () => {
    if (stopped) return;
    const here = pano.getPosition();
    // The street picture can take a moment to load its first position: wait for it.
    if (!here) { timer = setTimeout(step, stepMs); return; }
    if (distance(here, ll(CORNERS[target])) < 22) target++;
    if (target >= CORNERS.length) { onArrive?.(); return; }
    const want = headingTo([here.lat(), here.lng()], CORNERS[target]);
    const links = pano.getLinks() ?? [];
    const best = links.reduce((a, b) => (!a || turnBetween(b.heading, want) < turnBetween(a.heading, want) ? b : a), null);
    if (best && turnBetween(best.heading, want) < 75) {
      pano.setPano(best.pano);
      pano.setPov({ heading: best.heading, pitch: -4 });
      car.setIcon({ ...car.getIcon(), rotation: best.heading });
    } else {
      pano.setPov({ heading: want, pitch: -4 });
    }
    timer = setTimeout(step, stepMs);
  };
  pano.addListener('position_changed', () => { const at = pano.getPosition(); if (at) { car.setPosition(at); mini.panTo(at); } });
  timer = setTimeout(step, stepMs);
  return { stop() { stopped = true; clearTimeout(timer); box.innerHTML = ''; } };
}
