import React from 'react';
import { Calendar } from 'lucide-react';
import KPICard from './KPICard';
import LeadSourcesChart from './LeadSourcesChart';
import RevenueFlow from './RevenueFlow';
import CompanyLeads from './CompanyLeads';
import { kpiData, navigationItems } from '../data/sampleData';

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo">A</div>
                    <span className="company-name">Acme Inc</span>
                </div>

                <div className="search-box">
                    <input type="text" placeholder="Search" />
                </div>

                <div className="nav-section">
                    <div className="nav-section-title">Prospect</div>
                    {navigationItems.prospect.map((item, index) => (
                        <div key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </div>
                    ))}
                </div>

                <div className="nav-section">
                    <div className="nav-section-title">Engage</div>
                    {navigationItems.engage.map((item, index) => (
                        <div key={index} className="nav-item">
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </div>
                    ))}
                </div>

                <div className="nav-section">
                    <div className="nav-section-title">Win & Close</div>
                    {navigationItems.winClose.map((item, index) => (
                        <div key={index} className="nav-item">
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </div>
                    ))}
                </div>

                <div className="nav-section">
                    <div className="nav-section-title">Tools</div>
                    {navigationItems.tools.map((item, index) => (
                        <div key={index} className="nav-item">
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </div>
                    ))}
                </div>

                <div className="nav-item" style={{ marginTop: '30px' }}>
                    <span>⚙️</span>
                    <span>Admin Settings</span>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <div className="date-range">
                    <Calendar size={16} />
                    <span>1 Oct - 30 Oct, 2025</span>
                </div>

                <div className="dashboard-header">
                    <h1 className="dashboard-title">Welcome Back, John!</h1>
                    <p className="dashboard-subtitle">
                        Today you have <span>3 new leads</span>, <span>2 follow-ups due</span>
                    </p>
                </div>

                {/* KPI Cards */}
                <div className="kpi-grid">
                    {kpiData.map((kpi) => (
                        <KPICard key={kpi.id} data={kpi} />
                    ))}
                </div>

                {/* Charts Section */}
                <div className="charts-section">
                    <LeadSourcesChart />
                    <RevenueFlow />
                </div>

                {/* Company Leads Table */}
                <CompanyLeads />
            </main>
        </div>
    );
};

export default Dashboard;