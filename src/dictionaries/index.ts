import { en } from "./en";
import { ar } from "./ar";

const dictionaries = { en, ar };

export const getDictionary = (lang: 'en' | 'ar') => {
  return dictionaries[lang] || dictionaries.en;
};