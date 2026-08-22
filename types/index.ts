export type ChapterId = 
  | 'entry'
  | 'thought'
  | 'memory'
  | 'emotion'
  | 'imagination'
  | 'dream'
  | 'chaos'
  | 'silence'
  | 'self'
  | 'question'
  | 'end';

export interface ChapterMeta {
  index: string;
  id: ChapterId;
  label: string;
  title: string;
}