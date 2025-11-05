import React from 'react';

const KPICard = ({ data }) => {
    return (
        <div className="kpi-card">
            <div className="kpi-header">
                <div className={`kpi-icon ${data.color}`}>
                    <span>{data.icon}</span>
                </div>
                <span className="kpi-title">{data.title}</span>
            </div>
            <div className="kpi-value">{data.value}</div>
            <div className={`kpi-change ${data.isPositive ? 'positive' : 'negative'}`}>
                {data.change}
                <span className="kpi-change-label">{data.changeLabel}</span>
            </div>
        </div>
    );
};

export default KPICard;