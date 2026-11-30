import { noteChapters, getAllNoteTopics } from "./curriculum.js";

import { getPostgreSQLDocsForTopic } from "./postgresqlDocs.js";

export { noteChapters, getAllNoteTopics };

import { chapter01Lessons } from "./lessons/chapter-01.js";
import { chapter02Lessons } from "./lessons/chapter-02.js";
import { chapter03Lessons } from "./lessons/chapter-03.js";
import { chapter04Lessons } from "./lessons/chapter-04.js";
import { chapter05Lessons } from './lessons/chapter-05.js';
import { chapter06Lessons } from './lessons/chapter-06.js';
import { chapter07Lessons } from './lessons/chapter-07.js';
import { chapter08Lessons } from './lessons/chapter-08.js';
import { chapter09Lessons } from './lessons/chapter-09.js';
import { chapter10Lessons } from './lessons/chapter-10.js';
import { chapter11Lessons } from './lessons/chapter-11.js';

const allTopics = getAllNoteTopics();

const allLessons = [
  ...chapter01Lessons,
  ...chapter02Lessons,
  ...chapter03Lessons,
  ...chapter04Lessons,
  ...chapter05Lessons,
  ...chapter06Lessons,
  ...chapter07Lessons,
  ...chapter08Lessons,
  ...chapter09Lessons,
  ...chapter10Lessons,
  ...chapter11Lessons,
];

const lessonsBySlug = new Map(
  allLessons.map((lesson) => [lesson.slug, lesson]),
);

export function getTopicBySlug(slug) {
  return allTopics.find((topic) => topic.slug === slug) ?? null;
}

export function getTopicsByChapter(chapterSlug) {
  return allTopics.filter((topic) => topic.chapterSlug === chapterSlug);
}

export function searchNoteTopics(query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return allTopics;
  }

  const terms = normalizedQuery.split(/\s+/);

  return allTopics.filter((topic) => {
    const searchableText = [
      topic.slug,
      topic.title,
      topic.summary,
      topic.chapterTitle,
      topic.chapterLabel,
      topic.dialect,
      ...topic.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => searchableText.includes(term));
  });
}

export function getTopicDocumentation(topicSlug) {
  const topic = getTopicBySlug(topicSlug);

  return getPostgreSQLDocsForTopic(topic);
}

export function getTopicLesson(slug) {
  return lessonsBySlug.get(slug) ?? null;
}

export function getChapterLessonCoverage(chapterSlug) {
  const chapterTopics = allTopics.filter(
    (topic) => topic.chapterSlug === chapterSlug,
  );

  const completedLessons = chapterTopics.filter((topic) =>
    lessonsBySlug.has(topic.slug),
  );

  return {
    total: chapterTopics.length,
    completed: completedLessons.length,
    remaining: chapterTopics.length - completedLessons.length,
  };
}
