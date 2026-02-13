import React from 'react';
import { HeaderFormat } from '@/lib/types';
import Image from 'next/image';

interface NoteHeaderProps {
    format: HeaderFormat;
    instituteName?: string;
    instituteAddress?: string;
}

const NoteHeader: React.FC<NoteHeaderProps> = ({ format, instituteName, instituteAddress }) => {
    if (format === 'minimal') {
        return (
            <div className="border-b-2 border-gray-300 pb-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-800 uppercase tracking-wide">Note</h1>
            </div>
        );
    }

    if (format === 'custom') {
        return (
            <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-xl font-bold text-blue-900 uppercase">{instituteName || 'Institute Name'}</h1>
                <p className="text-sm text-gray-600 mt-1">{instituteAddress || 'Address Line 1, City, State, Country'}</p>
            </div>
        );
    }

    // format === 'iiit' (Default)
    return (
        <div className="text-center border-b-[3px] border-black pb-4 mb-6 relative">
            {/* Placeholder for Logo if needed */}
            <div className="flex flex-col items-center justify-center space-y-1">
                <h1 className="text-xl font-bold text-[#003366] uppercase tracking-wide">
                    Indian Institute of Information Technology Sri City, Chittoor
                </h1>
                <p className="text-xs font-semibold text-gray-700">
                    (An Institute of National Importance under an Act of Parliament)
                </p>
                <p className="text-xs text-gray-600">
                    630 Gnan Marg, Sri City, Chittoor District - 517 646, Andhra Pradesh, India
                </p>
                <p className="text-xs text-gray-600">
                    Tel: +91-7306473364 | <a href="mailto:contact@iiits.in" className="hover:underline">contact@iiits.in</a> | <a href="https://www.iiits.ac.in" target="_blank" rel="noreferrer" className="hover:underline text-blue-700">www.iiits.ac.in</a>
                </p>
            </div>
        </div>
    );
};

export default NoteHeader;
