import type { BusinessPDFormData } from './businessPdForm';
import type { CashSalaryFormData } from './cashSalaryForm';
import type { PDFormData } from './pdForm';

export type PDTab = 'salaried' | 'business' | 'cash_salary';

export type SavedDraft =
  | {
      id: string;
      tab: 'salaried';
      createdAt: string;
      updatedAt: string;
      data: PDFormData;
    }
  | {
      id: string;
      tab: 'business';
      createdAt: string;
      updatedAt: string;
      data: BusinessPDFormData;
    }
  | {
      id: string;
      tab: 'cash_salary';
      createdAt: string;
      updatedAt: string;
      data: CashSalaryFormData;
    };

export type ActiveDraftMap = Partial<Record<PDTab, string>>;
