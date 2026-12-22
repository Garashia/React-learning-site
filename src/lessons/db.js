import db from './db.json';
import example0 from './web';
import example1 from './js';
import example2 from './async';
import example3 from './jsx';
import example4 from './lesson1';
import example5 from './lesson2';
import example6 from './lesson4';
import example7 from './lesson3';
import example8 from './lesson9';
import example9 from './lesson5';
import example10 from './lesson6';
import example11 from './lesson7';
import example12 from './lesson8';
import example13 from './toolchain';
import example14 from './lesson10';
const examples = {"web": example0, "js": example1, "async": example2, "jsx": example3, "lesson1": example4, "lesson2": example5, "lesson4": example6, "lesson3": example7, "lesson9": example8, "lesson5": example9, "lesson6": example10, "lesson7": example11, "lesson8": example12, "toolchain": example13, "lesson10": example14};
export function listLessons() { return db; }
export function loadLessonBySlug(slug) {
  const meta = db.find(x => x.slug === slug);
  return meta ? { ...meta, sandboxFiles: examples[slug].files } : null;
}
