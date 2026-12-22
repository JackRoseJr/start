// Loads the bundled export libraries (jsPDF, docx, JSZip) from this folder instead of the internet,
// so PDF, Word and ZIP exports work offline. Each returns an object shaped like the module the app used before.
const cache = {};
export function loadUMD(file, globalName) {
  if (!cache[file]) cache[file] = new Promise((resolve, reject) => {
    const done = () => { const g = window[globalName]; g ? resolve(Object.assign({ default: g }, g)) : reject(new Error(file + ' did not load')); };
    if (window[globalName]) return done();
    const s = document.createElement('script');
    s.src = new URL(file, import.meta.url).href;
    s.onload = done;
    s.onerror = () => { delete cache[file]; reject(new Error('Could not load ' + file)); };
    document.head.appendChild(s);
  });
  return cache[file];
}
export const jspdf = () => loadUMD('jspdf.umd.min.js', 'jspdf');
export const docx = () => loadUMD('docx.umd.js', 'docx');
export const jszip = () => loadUMD('jszip.min.js', 'JSZip');
