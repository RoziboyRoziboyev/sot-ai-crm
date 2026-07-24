import React, { useState } from 'react';
import { 
  Sliders, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertOctagon, 
  Save, 
  Sparkles, 
  FileCode,
  Check
} from 'lucide-react';

export const ScriptConstructor = ({ onClose }) => {
  const [isSaved, setIsSaved] = useState(false);

  // Script Checklist Items
  const [checklist, setChecklist] = useState([
    { id: 1, title: 'Salomlashuv va brendni tanishtirish', weight: 15, required: true },
    { id: 2, title: 'Mijoz og\'riqli nuqtasi va ehtiyojini aniqlash', weight: 25, required: true },
    { id: 3, title: 'Mahsulot taqdimoti (Presentation)', weight: 20, required: true },
    { id: 4, title: 'E\'tirozlar bilan ishlash (Objection handling)', weight: 20, required: true },
    { id: 5, title: 'Bitimni yopish yoki demoga kelishuv (Closing)', weight: 20, required: true },
  ]);

  // Forbidden Words Config
  const [forbiddenWords, setForbiddenWords] = useState([
    "bilmayman",
    "bilmadim",
    "qimmat",
    "boshqa joydan oling",
    "bizda yo'q",
    "javob bera olmayman"
  ]);

  const [newWordInput, setNewWordInput] = useState('');
  const [newChecklistTitle, setNewChecklistTitle] = useState('');

  const handleAddForbiddenWord = () => {
    if (newWordInput.trim()) {
      setForbiddenWords(prev => [...prev, newWordInput.trim().toLowerCase()]);
      setNewWordInput('');
    }
  };

  const handleRemoveForbiddenWord = (wordToRemove) => {
    setForbiddenWords(prev => prev.filter(w => w !== wordToRemove));
  };

  const handleAddChecklistItem = () => {
    if (newChecklistTitle.trim()) {
      setChecklist(prev => [
        ...prev,
        { id: Date.now(), title: newChecklistTitle.trim(), weight: 15, required: true }
      ]);
      setNewChecklistTitle('');
    }
  };

  const handleRemoveChecklistItem = (id) => {
    setChecklist(prev => prev.filter(item => item.id !== id));
  };

  const handleSaveConfig = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-100">ROP Skript va Taqiqlangan So'zlar Konstruktori</h2>
            <p className="text-xs text-slate-400">AI audio analizatori uchun kompaniya skripti va taqiqlangan so'zlar lug'atini sozlang</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleSaveConfig}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
          >
            {isSaved ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? "Sozlamalar Saqlandi!" : "Skriptni Saqlash"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Box 1: Sales Script Checklist Constructor */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2">
              <FileCode className="w-4 h-4 text-indigo-400" />
              <span>Sotuv Skripti va Majburiy Bosqichlar Checklisti</span>
            </h3>
            <span className="text-[10px] text-indigo-300 font-mono">SOT AI Sotuv Metodologiyasi</span>
          </div>

          <p className="text-xs text-slate-400">
            AI har bir suhbatni ushbu bosqichlar mavjudligiga qarab baholaydi va ball beradi.
          </p>

          <div className="space-y-2.5">
            {checklist.map((item, idx) => (
              <div key={item.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="font-semibold text-slate-200">{item.title}</span>
                </div>
                <button
                  onClick={() => handleRemoveChecklistItem(item.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add new checklist item input */}
          <div className="flex items-center space-x-2 pt-2">
            <input
              type="text"
              value={newChecklistTitle}
              onChange={(e) => setNewChecklistTitle(e.target.value)}
              placeholder="Yangi skript bosqichini kiriting..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleAddChecklistItem}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Qo'shish</span>
            </button>
          </div>
        </div>

        {/* Box 2: Forbidden Words Constructor */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2">
              <AlertOctagon className="w-4 h-4 text-rose-400" />
              <span>Taqiqlangan So'zlar va Iboralar Lug'ati</span>
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
              Auto Warning
            </span>
          </div>

          <p className="text-xs text-slate-400">
            Sotuvchi suhbatda ushbu so'zlarni ishlatsa, AI zudlik bilan suhbatni <strong>"Sifatsiz (Flagged)"</strong> deb belgilaydi va ROP-ga ogohlantirish yuboradi.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {forbiddenWords.map((word, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center space-x-2"
              >
                <span>"{word}"</span>
                <button
                  onClick={() => handleRemoveForbiddenWord(word)}
                  className="hover:text-white transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* Add new forbidden word input */}
          <div className="flex items-center space-x-2 pt-4">
            <input
              type="text"
              value={newWordInput}
              onChange={(e) => setNewWordInput(e.target.value)}
              placeholder="Taqiqlangan so'z (masalan: 'bilmayman')..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={handleAddForbiddenWord}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center space-x-1 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Qo'shish</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
