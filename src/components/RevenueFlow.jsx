import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { revenueFlowData } from '../data/sampleData';

const RevenueFlow = () => {
    const totalRevenue = revenueFlowData.reduce((sum, item) => sum + item.revenue, 0);
    const maxRevenue = Math.max(...revenueFlowData.map(item => item.revenue));
    const bestMonth = revenueFlowData.find(item => item.revenue === maxRevenue);

    return (
        <div className="chart-card">
            <div className="chart-header">
                <TrendingUp />
                <h3 className="chart-title">Revenue Flow</h3>
            </div>

            <div className="revenue-amount">${totalRevenue.toLocaleString()}</div>
            <div className="revenue-subtitle">Total Revenue (Last 6 Months)</div>

            <ResponsiveContainer width="100%" height={200}>
                <BarChart data={revenueFlowData}>
                    <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#999', fontSize: 12 }}
                    />
                    <YAxis hide />
                    <Tooltip
                        formatter={(value) => `$${value.toLocaleString()}`}
                        contentStyle={{
                            backgroundColor: '#fff',
                            border: '1px solid #e5e5e5',
                            borderRadius: '6px',
                            fontSize: '12px'
                        }}
                    />
                    <Bar
                        dataKey="revenue"
                        fill="#4F46E5"
                        radius={[4, 4, 0, 0]}
                        maxBarSize={50}
                    />
                </BarChart>
            </ResponsiveContainer>

            <div className="best-performing">
                <div className="best-performing-title">Best Performing Month</div>
                <div className="best-performing-text">
                    {bestMonth.month} is the highest revenue for the last 6 months with ${bestMonth.revenue.toLocaleString()}
                </div>
                <div className="month-bars">
                    {revenueFlowData.map((item, index) => (
                        <div
                            key={index}
                            className={`month-bar ${item.revenue === maxRevenue ? '' : 'inactive'}`}
                            style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RevenueFlow;