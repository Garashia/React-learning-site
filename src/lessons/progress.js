const progressKey = 'react-course-progress-v2';
const lastKey = 'react-course-last-v2';

export function readProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(progressKey) || '[]');
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}
export function writeProgress(data) {
  try { localStorage.setItem(progressKey, JSON.stringify(data)); return true; }
  catch { return false; }
}
export function readLast() {
  try { return localStorage.getItem(lastKey); } catch { return null; }
}
export function writeLast(slug) {
  try { localStorage.setItem(lastKey, slug); } catch { /* storage unavailable */ }
}
