import { RETIRED_EXAMS, type ExamMeta } from '../data/exams';

/**
 * True for records kept for historical context. Lifecycle alone is not enough:
 * MLA-C01 is still `retiring` but already lives in the archive collection.
 */
export const isArchivedExam = (exam: ExamMeta): boolean =>
  RETIRED_EXAMS.some((retired) => retired.id === exam.id);

/**
 * Raw internal route for an exam record. Components wrap this with `withBase`.
 * Current exams use `/certs/<tier>/<slug>/`; archived records use
 * `/certs/archive/<slug>/`.
 */
export const getExamRoute = (exam: ExamMeta): string =>
  isArchivedExam(exam)
    ? `/certs/archive/${exam.slug}/`
    : `/certs/${exam.tier.toLowerCase()}/${exam.slug}/`;
