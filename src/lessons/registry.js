import { loadLessonBySlug } from './db';
export function getLesson(id) { return loadLessonBySlug(id); }
