export type HeaderFormat = 'iiit' | 'custom' | 'minimal';

export interface Signature {
    id: string;
    name: string;
    designation: string;
    order?: number;
}

export interface NoteData {
    to: string;
    date: string;
    subject: string;
    eventName: string;
    eventDates: string;
    participants: string;
    purpose: string;
    budgetSource: string;
    meals: {
        breakfast: boolean;
        lunch: boolean;
        dinner: boolean;
    };
    description: string;
    signatures: Signature[];
    headerFormat: HeaderFormat;
    instituteName?: string;
    instituteAddress?: string;
}
