import React, { createContext, useContext, useState } from 'react';

const CompanyContext = createContext();

export const initialCompanies = [
  {
    id: 'comp_apex',
    name: 'Apex Tech LLC',
    slug: 'apex-tech',
    webhookSecret: 'sec_apex_987654',
    amoCrmSubdomain: 'apextech.amocrm.ru'
  },
  {
    id: 'comp_softline',
    name: 'Softline Asia',
    slug: 'softline-asia',
    webhookSecret: 'sec_softline_123456',
    amoCrmSubdomain: 'softline.amocrm.ru'
  }
];

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState(initialCompanies);
  const [activeCompany, setActiveCompany] = useState(() => {
    const saved = localStorage.getItem('sot_active_company_id');
    return initialCompanies.find(c => c.id === saved) || initialCompanies[0];
  });

  const changeCompany = (companyId) => {
    const found = companies.find(c => c.id === companyId);
    if (found) {
      setActiveCompany(found);
      localStorage.setItem('sot_active_company_id', found.id);
    }
  };

  const addCompany = (newComp) => {
    setCompanies(prev => [newComp, ...prev]);
    setActiveCompany(newComp);
    localStorage.setItem('sot_active_company_id', newComp.id);
  };

  return (
    <CompanyContext.Provider value={{ companies, activeCompany, changeCompany, addCompany }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
};
