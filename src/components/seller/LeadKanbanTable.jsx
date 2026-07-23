import React, { useState } from 'react';
import { 
  PhoneCall, 
  Search, 
  Plus, 
  Filter, 
  DollarSign, 
  Building, 
  User, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const STATUS_CONFIG = {
  new: { label: "Yangi Lidlar", color: "bg-sky-500/10 text-sky-400 border-sky-500/30", badge: "bg-sky-500" },
  thinking: { label: "O'ylamoqda", color: "bg-amber-500/10 text-amber-400 border-amber-500/30", badge: "bg-amber-500" },
  sold: { label: "Sotildi", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30", badge: "bg-emerald-500" },
  rejected: { label: "Rad etdi", color: "bg-rose-500/10 text-rose-400 border-rose-500/30", badge: "bg-rose-500" }
};

export const LeadKanbanTable = ({ leads, onStartCall, onUpdateLeadStatus }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeadModal, setSelectedLeadModal] = useState(null);

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-4">
      
      {/* Search & Actions Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Lid ismi, kompaniya yoki telefon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <span className="font-semibold text-slate-200">{filteredLeads.length} ta lid</span>
          <span>&bull;</span>
          <span>Mini-CRM bitta bosishda biriktirilgan qo'ng'iroqlar</span>
        </div>

      </div>

      {/* Kanban Board Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.keys(STATUS_CONFIG).map((statusKey) => {
          const statusLeads = filteredLeads.filter((l) => l.status === statusKey);
          const config = STATUS_CONFIG[statusKey];

          return (
            <div key={statusKey} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col space-y-3 min-h-[400px]">
              
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${config.badge}`} />
                  <h3 className="font-bold text-xs text-slate-200">{config.label}</h3>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                  {statusLeads.length}
                </span>
              </div>

              {/* Cards list */}
              <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                {statusLeads.length === 0 ? (
                  <div className="py-8 text-center text-slate-500 text-xs border border-dashed border-slate-800/80 rounded-xl">
                    Lidlar yo'q
                  </div>
                ) : (
                  statusLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 shadow-md space-y-3 transition-all group"
                    >
                      <div>
                        <div className="flex items-start justify-between">
                          <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors">
                            {lead.name}
                          </h4>
                          <span className="text-[10px] font-bold text-emerald-400">
                            {(lead.value / 1000000).toFixed(1)}M UZS
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                          <Building className="w-3 h-3 text-slate-500" />
                          <span>{lead.company}</span>
                        </p>
                      </div>

                      <div className="text-[11px] text-slate-400 font-mono bg-slate-900 p-2 rounded-lg border border-slate-800/60 flex items-center justify-between">
                        <span>{lead.phone}</span>
                        <span className="text-slate-500">{lead.productName}</span>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-between pt-1">
                        
                        <select
                          value={lead.status}
                          onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value)}
                          className="bg-slate-900 text-[11px] font-semibold text-slate-300 border border-slate-800 rounded-lg px-2 py-1 focus:outline-none"
                        >
                          <option value="new">Yangi</option>
                          <option value="thinking">O'ylamoqda</option>
                          <option value="sold">Sotildi</option>
                          <option value="rejected">Rad etdi</option>
                        </select>

                        {/* Call Now button */}
                        <button
                          onClick={() => onStartCall(lead)}
                          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 active:scale-95 transition-transform"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>Qo'ng'iroq</span>
                        </button>

                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
