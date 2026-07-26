import React, { createContext, useContext, useState, useEffect } from 'react';

const CompanyContext = createContext();

export const initialCompanies = [
  {
    id: 'comp_apex',
    name: 'Apex Tech LLC',
    slug: 'apex-tech',
    owner: 'Abdulboriy Rahimov',
    ceoEmail: 'ceo@apextech.uz',
    ropEmail: 'rop@apextech.uz',
    plan: 'PRO',
    minutesUsed: 1420,
    minutesLimit: 3500,
    status: 'active',
    sellersCount: 8,
    webhookSecret: 'sec_apex_987654',
    amoCrmSubdomain: 'apextech.amocrm.ru'
  },
  {
    id: 'comp_softline',
    name: 'Softline Asia',
    slug: 'softline-asia',
    owner: 'Sardor Mirzayev',
    ceoEmail: 'ceo@softline.uz',
    ropEmail: 'rop@softline.uz',
    plan: 'Enterprise',
    minutesUsed: 4200,
    minutesLimit: 10000,
    status: 'active',
    sellersCount: 24,
    webhookSecret: 'sec_softline_123456',
    amoCrmSubdomain: 'softline.amocrm.ru'
  }
];

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem('sot_all_companies');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return initialCompanies; }
    }
    return initialCompanies;
  });

  const [activeCompany, setActiveCompany] = useState(() => {
    const savedId = localStorage.getItem('sot_active_company_id');
    const list = (() => {
      const s = localStorage.getItem('sot_all_companies');
      if (s) { try { return JSON.parse(s); } catch (e) { return initialCompanies; } }
      return initialCompanies;
    })();
    return list.find(c => c.id === savedId) || list[0];
  });

  useEffect(() => {
    localStorage.setItem('sot_all_companies', JSON.stringify(companies));
  }, [companies]);

  const changeCompany = (companyId) => {
    const found = companies.find(c => c.id === companyId);
    if (found) {
      setActiveCompany(found);
      localStorage.setItem('sot_active_company_id', found.id);
    }
  };

  const addCompany = (newComp) => {
    const companyObj = {
      id: newComp.id || `comp_${Date.now()}`,
      name: newComp.name,
      slug: newComp.slug || newComp.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      owner: newComp.owner || newComp.ceoName || 'Kompaniya Rahbari',
      ceoEmail: newComp.ceoEmail || '',
      ceoPassword: newComp.ceoPassword || '123456',
      ropEmail: newComp.ropEmail || '',
      ropPassword: newComp.ropPassword || '123456',
      plan: newComp.plan || 'PRO',
      minutesUsed: 0,
      minutesLimit: newComp.minutesLimit || 3500,
      status: 'active',
      sellersCount: newComp.sellersCount || 1,
      webhookSecret: newComp.webhookSecret || `sec_${Math.random().toString(36).substring(2, 10)}`,
      amoCrmSubdomain: newComp.amoCrmSubdomain || ''
    };

    setCompanies(prev => [companyObj, ...prev]);
    setActiveCompany(companyObj);
    localStorage.setItem('sot_active_company_id', companyObj.id);
    return companyObj;
  };

  const deleteCompany = (companyId) => {
    setCompanies(prev => {
      const filtered = prev.filter(c => c.id !== companyId);
      if (activeCompany?.id === companyId && filtered.length > 0) {
        setActiveCompany(filtered[0]);
        localStorage.setItem('sot_active_company_id', filtered[0].id);
      }
      return filtered;
    });
  };

  return (
    <CompanyContext.Provider value={{ companies, activeCompany, changeCompany, addCompany, deleteCompany }}>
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

