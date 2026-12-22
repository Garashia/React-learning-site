import { listLessons } from './db';
import { COURSE_REVISION, getLessonMarkdown, fetchLatestRevision, latestHref } from './courseRelease';

test('全章と調査資料がアプリの同じリリースに含まれる',()=>{
  expect(COURSE_REVISION).toMatch(/^[a-f0-9]{16}$/);
  for(const lesson of listLessons())expect(getLessonMarkdown(lesson.markdownUrl)).toContain('[!ANSWER]');
  expect(getLessonMarkdown('/lessons/research.md')).not.toBeNull();
  expect(getLessonMarkdown('/missing.md')).toBeNull();
});
test('配信バージョンの確認はキャッシュを使わず、ルートを保持する',async()=>{
  const fetcher=jest.fn().mockResolvedValue({ok:true,json:async()=>({revision:'1234567890abcdef'})});
  const signal=new AbortController().signal;
  await expect(fetchLatestRevision(signal,fetcher,123)).resolves.toBe('1234567890abcdef');
  expect(fetcher).toHaveBeenCalledWith(expect.stringContaining('/course-version.json?check=123'),{cache:'no-store',signal});
  expect(latestHref('#/lesson/web')).toMatch(/\/latest\.html#\/lesson\/web$/);
});
test('不正な配信バージョンは更新通知に使わない',async()=>{
  const fetcher=jest.fn().mockResolvedValue({ok:true,json:async()=>({revision:'not a version'})});
  await expect(fetchLatestRevision(undefined,fetcher,123)).rejects.toThrow('Invalid release');
});
