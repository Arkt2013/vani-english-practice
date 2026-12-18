// Lessons index - exports all chapters and helper functions
import { CHAPTER_1 } from './chapters/ch1.js';
import { CHAPTER_2 } from './chapters/ch2.js';
import { CHAPTER_3 } from './chapters/ch3.js';
import { CHAPTER_4 } from './chapters/ch4.js';
import { CHAPTER_5 } from './chapters/ch5.js';

export const CHAPTERS = [CHAPTER_1, CHAPTER_2, CHAPTER_3, CHAPTER_4, CHAPTER_5];

/**
 * Get all lessons from all chapters
 * @returns {Array} All lessons sorted by chapter and lesson number
 */
export function getAllLessons() {
  return CHAPTERS.flatMap(chapter => 
    chapter.lessons.map(lesson => ({
      ...lesson,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      chapterTe: chapter.te,
    }))
  );
}

/**
 * Get a specific lesson by its id
 * @param {string} lessonId - The unique lesson identifier (e.g., 'ch1-l1')
 * @returns {Object|undefined} The lesson object with chapter context, or undefined
 */
export function getLesson(lessonId) {
  const allLessons = getAllLessons();
  return allLessons.find(lesson => lesson.id === lessonId);
}

/**
 * Get lessons for a specific chapter
 * @param {string} chapterId - The chapter identifier (e.g., 'ch1')
 * @returns {Array} Array of lessons in that chapter
 */
export function getLessonsByChapter(chapterId) {
  const chapter = CHAPTERS.find(ch => ch.id === chapterId);
  return chapter ? chapter.lessons : [];
}

/**
 * Check if a lesson is locked (requires completion of previous lessons)
 * @param {number} chapterNum - The chapter number (1-5)
 * @param {number} lessonNum - The lesson number within the chapter (1-15)
 * @returns {number} Number of lessons that must be completed first
 */
export function getRequiredLessonsCompleted(chapterNum, lessonNum) {
  // Chapter 1 lessons require nothing before them
  if (chapterNum === 1) return 0;
  // Other chapters require completing all previous chapters
  const previousLessons = CHAPTERS.slice(0, chapterNum - 1).reduce((sum, ch) => sum + ch.lessons.length, 0);
  return previousLessons + (lessonNum - 1);
}

/**
 * Get lesson unlock requirement for "Skip/Test Out" quiz
 * @param {string} chapterId - The chapter identifier
 * @returns {Object} Required completion count and unlocked lesson number
 */
export function getSkipTestRequirement(chapterId) {
  const chapter = CHAPTERS.find(ch => ch.id === chapterId);
  if (!chapter) return null;
  
  const chapterIndex = CHAPTERS.indexOf(chapter);
  const lessonsBefore = CHAPTERS.slice(0, chapterIndex).reduce((sum, ch) => sum + ch.lessons.length, 0);
  
  return {
    chapterId,
    requiredCompleted: lessonsBefore,
    testLessonNumber: 1,
  };
}

/**
 * Get progress info for a chapter
 * @param {string} chapterId - The chapter identifier
 * @param {Array} completedLessonIds - Array of completed lesson IDs
 * @returns {Object} Progress info including completed count, total, and percentage
 */
export function getChapterProgress(chapterId, completedLessonIds = []) {
  const chapter = CHAPTERS.find(ch => ch.id === chapterId);
  if (!chapter) return null;
  
  const total = chapter.lessons.length;
  const completed = chapter.lessons.filter(l => completedLessonIds.includes(l.id)).length;
  
  return {
    chapterId,
    total,
    completed,
    percentage: Math.round((completed / total) * 100),
    allCompleted: completed === total,
  };
}

/**
 * Get the first lesson of a chapter (for starting point)
 * @param {string} chapterId
 * @returns {Object|undefined}
 */
export function getFirstLessonOfChapter(chapterId) {
  const chapter = CHAPTERS.find(ch => ch.id === chapterId);
  return chapter ? chapter.lessons[0] : undefined;
}

// Re-export chapter types for type checking
export const CHAPTER_1_MODULE = CHAPTER_1;
export const CHAPTER_2_MODULE = CHAPTER_2;
export const CHAPTER_3_MODULE = CHAPTER_3;
export const CHAPTER_4_MODULE = CHAPTER_4;
export const CHAPTER_5_MODULE = CHAPTER_5;