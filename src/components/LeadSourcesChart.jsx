import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { leadSourcesData } from '../data/sampleData';

const LeadSourcesChart = () => {
    const total = leadSourcesData.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="chart-card">
            <div className="chart-header">
                <TrendingUp />
                <h3 className="chart-title">Lead Sources Breakdown</h3>
            </div>

            <div className="lead-sources-content">
                <div className="donut-chart-container">
                    <ResponsiveContainer width={180} height={180}>
                        <PieChart>
                            <Pie
                                data={leadSourcesData}
                                cx={90}
                                cy={90}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {leadSourcesData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="donut-center-text">
                        <div className="donut-center-number">{total.toLocaleString()}</div>
                        <div className="donut-center-label">total leads</div>
                    </div>
                </div>

                <div className="lead-sources-list">
                    {leadSourcesData.map((source, index) => (
                        <div key={index} className="lead-source-item">
                            <div className="lead-source-name">
                                <div
                                    className="lead-source-color"
                                    style={{ backgroundColor: source.color }}
                                />
                                <span>{source.name}</span>
                            </div>
                            <div className="lead-source-count">{source.value.toLocaleString()}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="more-details">More details</div>
        </div>
    );
};

export default LeadSourcesChart;