import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"



export type Period = '3' | '6' | '9' | string;

export interface ChartData {
    labels: string[];
    values: number[];
}

export const mockData = {
    '3': { labels: ['Jun', 'Jul', 'Agu'], values: [20, 67, 90] },
    '6': {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        values: [10, 25, 15, 30, 20, 35],
    },
    '9': { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Agu', 'Sep'], values: [3, 6, 2, 9, 7, 5, 43, 34, 3] }
};



export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
