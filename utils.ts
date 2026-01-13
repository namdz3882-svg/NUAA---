
import { Question } from "./types";

export const CHAPTER_NAMES: Record<string, string> = {
  '0': '绪论',
  '1': '第一章 领悟人生真谛 把握人生方向',
  '2': '第二章 追求远大理想 坚定崇高信念',
  '3': '第三章 继承优良传统 弘扬中国精神',
  '4': '第四章 明确价值标准 践行核心价值观',
  '5': '第五章 遵守道德规范 锤炼道德品格',
  '6': '第六章 学习法治思想 提升法治素养'
};

export const formatQuestionLabel = (question: Question): string => {
  if (!question) return '';
  
  const chapterName = CHAPTER_NAMES[question.chapter];
  if (chapterName) {
    const shortChapter = chapterName.split(' ')[0]; 
    const index = question.id.split('-').pop();
    return `${shortChapter} #${index}`;
  }

  return `题目 #${question.id}`;
};

export const getQuestionChapter = (id: string): string => {
  return id.split('-')[0];
};

export const sortQuestions = (questions: Question[]): Question[] => {
  return [...questions].sort((a, b) => {
    const chapA = parseInt(a.chapter);
    const chapB = parseInt(b.chapter);
    
    if (chapA !== chapB) return chapA - chapB;

    const idxA = parseInt(a.id.split('-').pop() || '0');
    const idxB = parseInt(b.id.split('-').pop() || '0');
    return idxA - idxB;
  });
};
