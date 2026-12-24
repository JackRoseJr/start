// Solar position (NOAA algorithm) and Nuuk calendar helpers.
const R = Math.PI / 180;
export const NUUK = { lat: 64.1767, lon: -51.7361 };

// Greenland (America/Nuuk) is UTC-2, with summer time UTC-1 between the
// last Sundays of March and October (01:00 UTC), as in the EU.
function lastSunday(year, month) { // month 0-based
  const d = new Date(Date.UTC(year, month + 1, 0));
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return d;
}
export function nuukOffsetHours(year, month, day) {
  const t = Date.UTC(year, month, day, 12);
  const a = lastSunday(year, 2).getTime() + 3600e3, b = lastSunday(year, 9).getTime() + 3600e3;
  return t >= a && t < b ? -1 : -2;
}

// Local Nuuk date + minutes after midnight -> UTC Date
export function nuukToUTC(year, month, day, minutes) {
  const off = nuukOffsetHours(year, month, day);
  return new Date(Date.UTC(year, month, day, 0, 0) + (minutes - off * 60) * 60e3);
}

// Today's date in Nuuk
export function nuukToday() {
  const now = new Date();
  // try offset -2 first, then check
  let d = new Date(now.getTime() - 2 * 3600e3);
  const off = nuukOffsetHours(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  d = new Date(now.getTime() + off * 3600e3);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}

export function sunPosition(date, lat, lon) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545) / 36525;
  const L0 = ((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360 + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = Math.sin(M * R) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * R) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * R) * 0.000289;
  const om = 125.04 - 1934.136 * T;
  const lam = L0 + C - 0.00569 - 0.00478 * Math.sin(om * R);
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(om * R);
  const decl = Math.asin(Math.sin(eps * R) * Math.sin(lam * R));
  const y = Math.tan(eps * R / 2) ** 2;
  const eot = 4 / R * (y * Math.sin(2 * L0 * R) - 2 * e * Math.sin(M * R) + 4 * e * y * Math.sin(M * R) * Math.cos(2 * L0 * R)
    - 0.5 * y * y * Math.sin(4 * L0 * R) - 1.25 * e * e * Math.sin(2 * M * R));
  const minUTC = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  const tst = minUTC + eot + 4 * lon;
  let ha = tst / 4 - 180;
  const cz = Math.sin(lat * R) * Math.sin(decl) + Math.cos(lat * R) * Math.cos(decl) * Math.cos(ha * R);
  const zen = Math.acos(Math.max(-1, Math.min(1, cz)));
  let el = 90 - zen / R;
  // atmospheric refraction
  if (el > -0.575) {
    const te = Math.tan(el * R);
    const ref = el > 5 ? 58.1 / te - 0.07 / te ** 3 + 0.000086 / te ** 5 : 1735 + el * (-518.2 + el * (103.4 + el * (-12.79 + el * 0.711)));
    el += ref / 3600;
  }
  const az0 = Math.acos(Math.max(-1, Math.min(1, (Math.sin(lat * R) * cz - Math.sin(decl)) / (Math.cos(lat * R) * Math.sin(zen)))));
  const az = ha > 0 ? (az0 / R + 180) % 360 : (540 - az0 / R) % 360;
  return { el, az };
}

// world direction toward the sun (x east, y up, z south)
export function sunVector(el, az, out) {
  const e = el * R, a = az * R;
  out.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
  return out;
}

// Nuuk climate normals (°C), monthly mean
const TEMP = [-7.4, -7.8, -7.9, -3.6, 0.8, 4.1, 6.5, 6.1, 3.5, -1.4, -4.1, -6.3];
export function nuukTemp(month) { return TEMP[month]; }

// snow line (m) by day of year: snow to the sea from November to May
export function snowLine(doy) {
  const k = [[0, -60], [130, -60], [160, 250], [190, 700], [230, 850], [260, 600], [290, 150], [310, -60], [366, -60]];
  for (let i = 1; i < k.length; i++) if (doy <= k[i][0]) {
    const t = (doy - k[i - 1][0]) / (k[i][0] - k[i - 1][0]);
    return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * t;
  }
  return -60;
}
export function lakesFrozen(doy) { return doy < 165 || doy > 300; }
export function dayOfYear(y, m, d) { return Math.round((Date.UTC(y, m, d) - Date.UTC(y, 0, 1)) / 86400e3) + 1; }
