import React, { useState } from 'react';
import { Building2, Search, ChevronRight } from 'lucide-react';
import { companyLeadsData } from '../data/sampleData';

const CompanyLeads = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredLeads = companyLeadsData.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.domain.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="table-card">
            <div className="table-header">
                <div className="table-title">
                    <Building2 />
                    <span>Company Leads</span>
                </div>
                <div className="table-search">
                    <Search />
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <table className="company-table">
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Description</th>
                        <th>Domains</th>
                        <th>Location</th>
                        <th>People</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {filteredLeads.map((lead) => (
                        <tr key={lead.id}>
                            <td>
                                <div className="company-cell">
                                    <div className="company-logo">{lead.logo}</div>
                                    <span className="company-name-text">{lead.name}</span>
                                </div>
                            </td>
                            <td className="description-cell">{lead.description}</td>
                            <td>
                                <a href={`https://${lead.domain}`} className="domain-link" target="_blank" rel="noopener noreferrer">
                                    {lead.domain}
                                </a>
                            </td>
                            <td className="location-cell">{lead.location}</td>
                            <td>
                                <div className="avatar-cell">
                                    <span className="avatar">{lead.avatar}</span>
                                </div>
                            </td>
                            <td>
                                <div className="row-actions">
                                    <ChevronRight className="action-icon" />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CompanyLeads;