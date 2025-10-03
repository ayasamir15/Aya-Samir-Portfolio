
import { CATEGORIES } from './constants';

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  title: string;
  cover: string; // image url
  category: Exclude<Category, "All">;
  tools: string[];
  url?: string;
};
