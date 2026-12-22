import course from '../generated/course.json';

export const COURSE_REVISION=course.revision;
export function getLessonMarkdown(src) { return course.lessons[src] ?? null; }
export function latestHref(hash='') { return (process.env.PUBLIC_URL||'')+'/latest.html'+hash; }

// The unique URL avoids a cached response even when a CDN caches the base URL.
export async function fetchLatestRevision(signal, fetcher=fetch, now=Date.now()) {
  const response=await fetcher((process.env.PUBLIC_URL||'')+'/course-version.json?check='+now,
    {cache:'no-store',signal});
  if(!response.ok)throw new Error('Version check failed');
  const {revision}=await response.json();
  if(typeof revision!=='string'||!(/^[a-f0-9]{16}$/).test(revision))throw new Error('Invalid release');
  return revision;
}
