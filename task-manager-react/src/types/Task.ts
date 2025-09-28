export interface Task {
  name: string;
  type: 'Easy' | 'Medium' | 'Hard';
  start: string; // ISO date string
  end: string;   // ISO date string
  completed: boolean;
}