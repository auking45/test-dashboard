import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data }) => {
    if (!data || data.length === 0) {
        return <div className="text-gray-400 p-4 flex items-center justify-center h-64 border border-dashed border-gray-600 rounded">No time series data available to display.</div>;
    }

    return (
        <div className="w-full h-80 mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                    <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} tickMargin={10} />
                    <YAxis yAxisId="left" stroke="#60A5FA" tick={{ fill: '#60A5FA' }} />
                    <YAxis yAxisId="right" orientation="right" stroke="#34D399" tick={{ fill: '#34D399' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F3F4F6' }} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Line yAxisId="left" type="monotone" dataKey="bootTime" name="Boot Time (ms)" stroke="#60A5FA" strokeWidth={2} activeDot={{ r: 6 }} />
                    <Line yAxisId="right" type="monotone" dataKey="memoryUsage" name="Memory Usage (MB)" stroke="#34D399" strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PerformanceChart;
