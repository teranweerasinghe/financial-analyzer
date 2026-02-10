'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import InputField from './InputField';
import ResultCard from './ResultCard';
import { inputContent, ratioContent } from '../data/educationalContent';

interface FinancialData {
    netProfit: string;
    totalRevenue: string; // Still keeping this in state even if not used in calc for now
    totalShares: string;
    sharePrice: string;
    equity: string;
    totalDebt: string;
    dividend: string;
}

interface CalculatedRatios {
    eps: number;
    pe: number;
    roe: number;
    debtToEquity: number;
    dividendYield: number;
}

const initialData: FinancialData = {
    netProfit: '',
    totalRevenue: '',
    totalShares: '',
    sharePrice: '',
    equity: '',
    totalDebt: '',
    dividend: '',
};

const CalculatorForm = () => {
    const [data, setData] = useState<FinancialData>(initialData);
    const [results, setResults] = useState<CalculatedRatios | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (field: keyof FinancialData) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setData((prev) => ({ ...prev, [field]: e.target.value }));
        if (results) setResults(null);
        if (error) setError(null);
    };

    const handleReset = () => {
        setData(initialData);
        setResults(null);
        setError(null);
    };

    const calculateRatios = () => {
        setError(null);

        const parse = (val: string) => parseFloat(val.replace(/,/g, ''));

        const netProfit = parse(data.netProfit);
        const totalShares = parse(data.totalShares);
        const sharePrice = parse(data.sharePrice);
        const equity = parse(data.equity);
        const totalDebt = parse(data.totalDebt);
        const dividend = parse(data.dividend);

        if (
            isNaN(netProfit) || isNaN(totalShares) || isNaN(sharePrice) ||
            isNaN(equity) || isNaN(totalDebt) || isNaN(dividend)
        ) {
            setError("Please fill in all fields with valid numbers.");
            return;
        }

        if (totalShares === 0 || equity === 0 || sharePrice === 0) {
            setError("Shares, Equity, and Share Price cannot be zero.");
            return;
        }

        const eps = netProfit / totalShares;
        const pe = sharePrice / eps;
        const roe = (netProfit / equity) * 100;
        const debtToEquity = totalDebt / equity;
        const dividendYield = (dividend / sharePrice) * 100;

        setResults({
            eps: parseFloat(eps.toFixed(2)),
            pe: parseFloat(pe.toFixed(2)),
            roe: parseFloat(roe.toFixed(2)),
            debtToEquity: parseFloat(debtToEquity.toFixed(2)),
            dividendYield: parseFloat(dividendYield.toFixed(2)),
        });
    };

    return (
        <div className="max-w-4xl mx-auto px-4 pb-20">

            <Card className="mb-10 border-gray-100 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-xl md:text-2xl text-center text-gray-800">
                        Enter Company Figures
                    </CardTitle>
                    <CardDescription className="text-center text-gray-500">
                        Fill in the details below to generate your report
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <InputField
                            id="netProfit"
                            label="Net Profit"
                            value={data.netProfit}
                            onChange={handleInputChange('netProfit')}
                            content={inputContent.netProfit}
                            placeholder="e.g. 200000"
                        />
                        <InputField
                            id="totalRevenue"
                            label="Total Revenue"
                            value={data.totalRevenue}
                            onChange={handleInputChange('totalRevenue')}
                            content={inputContent.totalRevenue}
                            placeholder="e.g. 1000000"
                        />
                        <InputField
                            id="totalShares"
                            label="Total Shares Outstanding"
                            value={data.totalShares}
                            onChange={handleInputChange('totalShares')}
                            content={inputContent.totalShares}
                            placeholder="e.g. 100000"
                        />
                        <InputField
                            id="sharePrice"
                            label="Share Price"
                            value={data.sharePrice}
                            onChange={handleInputChange('sharePrice')}
                            content={inputContent.sharePrice}
                            placeholder="e.g. 120"
                        />
                        <InputField
                            id="equity"
                            label="Shareholders Equity"
                            value={data.equity}
                            onChange={handleInputChange('equity')}
                            content={inputContent.equity}
                            placeholder="e.g. 3000000"
                        />
                        <InputField
                            id="totalDebt"
                            label="Total Debt"
                            value={data.totalDebt}
                            onChange={handleInputChange('totalDebt')}
                            content={inputContent.totalDebt}
                            placeholder="e.g. 2000000"
                        />
                        <InputField
                            id="dividend"
                            label="Annual Dividend Per Share"
                            value={data.dividend}
                            onChange={handleInputChange('dividend')}
                            content={inputContent.dividend}
                            placeholder="e.g. 2"
                        />
                    </div>

                    {error && (
                        <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm text-center">
                            {error}
                        </div>
                    )}

                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={calculateRatios}
                            size="lg"
                            className="w-full sm:w-auto px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300"
                        >
                            <Calculator className="mr-2 h-4 w-4" />
                            Calculate Ratios
                        </Button>
                        <Button
                            onClick={handleReset}
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto px-8 border-gray-200 text-gray-600 hover:bg-gray-50"
                        >
                            <RotateCcw className="mr-2 h-4 w-4" />
                            Reset
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <AnimatePresence>
                {results && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <ResultCard
                                title="Earnings Per Share (EPS)"
                                value={results.eps}
                                content={ratioContent.eps}
                            />
                            <ResultCard
                                title="Price to Earnings (P/E)"
                                value={results.pe}
                                content={ratioContent.pe}
                            />
                            <ResultCard
                                title="Return on Equity (ROE)"
                                value={results.roe}
                                suffix="%"
                                content={ratioContent.roe}
                            />
                            <ResultCard
                                title="Debt to Equity Ratio"
                                value={results.debtToEquity}
                                content={ratioContent.debtToEquity}
                            />
                            <ResultCard
                                title="Dividend Yield"
                                value={results.dividendYield}
                                suffix="%"
                                content={ratioContent.dividendYield}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CalculatorForm;
