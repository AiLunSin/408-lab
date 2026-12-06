import type { StackTestCase, FunctionTestCase } from '../judge/browserJudge';

export interface QuizQuestion {
  id: string;
  stem: string;
  options: string[];
  answer: number; // 正确选项下标
  explain: string;
  syllabusId: string;
}

export interface SyllabusItem {
  syllabusId: string;
  text: string;
}

export interface Explain {
  paragraphs: string[];
  points: string[];
}

export type VizKind = 'stack' | 'array' | 'wip';

/** 通用“数组/队列”可视化：每一步给出当前格子内容与高亮下标 */
export interface ArrayVizStep {
  text: string;
  cells: number[];
  highlight: number[];
}
export interface ArrayVizData {
  cells: number[];
  steps: ArrayVizStep[];
}

export interface StackExercise {
  kind: 'stack';
  id: string;
  title: string;
  statement: string;
  entry: string;
  starter: string;
  language: 'js';
  tests: StackTestCase[];
  hints: string[];
}

export interface FunctionExercise {
  kind: 'function';
  id: string;
  title: string;
  statement: string;
  entry: 'solve';
  starter: string;
  language: 'js';
  tests: FunctionTestCase[];
  hints: string[];
}

export interface WipExercise {
  kind: 'wip';
  id: string;
  title: string;
  statement: string;
  hints: string[];
}

export type ExerciseSpec = StackExercise | FunctionExercise | WipExercise;

export interface UnitContent {
  id: string;
  title: string;
  course: string;
  chapter: string;
  level: 'basic' | 'advanced';
  summary: string;
  syllabus: SyllabusItem[];
  explain: Explain;
  viz: VizKind;
  vizData?: ArrayVizData;
  exercise: ExerciseSpec;
  quiz: QuizQuestion[];
}