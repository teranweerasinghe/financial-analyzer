import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { EducationalContent } from '../data/educationalContent';

interface InputFieldProps {
    id: string;
    label: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    content?: EducationalContent; // Made optional for backward compatibility if needed, but we'll use it.
    currentExplanation?: string; // Legacy prop
    currentExample?: string; // Legacy prop
    type?: string;
}

const InputField: React.FC<InputFieldProps> = ({
    id,
    label,
    value,
    onChange,
    placeholder,
    content,
    type = 'number',
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2">
                <Label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}
                </Label>
                {content && (
                    <Popover open={isOpen} onOpenChange={setIsOpen}>
                        <PopoverTrigger asChild>
                            <HelpCircle
                                className={`h-4 w-4 cursor-pointer transition-colors ${isOpen ? 'text-blue-600' : 'text-gray-400 hover:text-blue-500'}`}
                            />
                        </PopoverTrigger>
                        <PopoverContent className="w-80 md:w-96 p-0 border-none shadow-xl bg-white rounded-xl overflow-hidden z-50">
                            <div className="bg-blue-600 p-4 text-white">
                                <h4 className="font-bold text-lg">{label}</h4>
                                <p className="text-blue-100 text-sm mt-1 opacity-90">{content.thinkOfItLike}</p>
                            </div>
                            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
                                <div>
                                    <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">What It Is</h5>
                                    <p className="text-sm text-gray-700 leading-relaxed">{content.whatItIs}</p>
                                </div>

                                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                    <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Example</h5>
                                    <p className="text-sm text-gray-700 font-mono whitespace-pre-line">{content.example}</p>
                                </div>

                                <div>
                                    <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Why It Matters</h5>
                                    <p className="text-sm text-gray-700 leading-relaxed">{content.whyItMatters}</p>
                                </div>

                                <div className="border-t border-gray-100 pt-3">
                                    <h5 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                                        Investor Tip
                                    </h5>
                                    <p className="text-sm text-gray-600 italic">{content.investorTip}</p>
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                )}
            </div>
            <Input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="transition-all duration-200 border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 bg-white"
            />
        </div>
    );
};

export default InputField;
