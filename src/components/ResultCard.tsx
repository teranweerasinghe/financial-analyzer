import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { EducationalContent } from '../data/educationalContent';

interface ResultCardProps {
    title: string;
    value: string | number;
    content: EducationalContent;
    prefix?: string;
    suffix?: string;
}

const ResultCard: React.FC<ResultCardProps> = ({
    title,
    value,
    content,
    prefix = '',
    suffix = '',
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <Card className="h-full border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white overflow-hidden flex flex-col">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gray-50/50 border-b border-gray-50 flex-none">
                    <CardTitle className="text-sm font-medium text-gray-600 truncate pr-2">
                        {title}
                    </CardTitle>
                    <Popover open={isOpen} onOpenChange={setIsOpen}>
                        <PopoverTrigger asChild>
                            <HelpCircle
                                className={`flex-none h-4 w-4 cursor-pointer transition-colors ${isOpen ? 'text-blue-600' : 'text-gray-400 hover:text-blue-500'}`}
                            />
                        </PopoverTrigger>
                        <PopoverContent className="w-80 md:w-96 p-0 border-none shadow-xl bg-white rounded-xl overflow-hidden z-50">
                            <div className="bg-blue-600 p-4 text-white">
                                <h4 className="font-bold text-lg">{title}</h4>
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
                </CardHeader>
                <CardContent className="pt-4 flex-grow flex items-center">
                    <div className="text-3xl font-bold text-gray-900">
                        {prefix}{value}{suffix}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default ResultCard;
