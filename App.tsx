import React, { useState, useEffect } from 'react';
import { 
  AppView, 
  InstallationData, 
  INITIAL_MATERIALS, 
  INITIAL_ACTIVITIES, 
  Material,
  Activity
} from './types';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Button } from './components/ui/Button';
import { generateInstallationReport } from './services/geminiService';

const App = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [user, setUser] = useState<string | null>(null);
  
  // App State
  const [data, setData] = useState<InstallationData>({
    id: Date.now().toString(),
    clientName: '',
    address: '',
    materials: INITIAL_MATERIALS,
    activities: INITIAL_ACTIVITIES,
    voltages: { l1n: '', l2n: '', l3n: '', l1l2: '', l2l3: '', l3l1: '' },
    photoPreviewUrl: null,
    notes: '',
  });

  const [aiLoading, setAiLoading] = useState(false);

  const handleLogin = (username: string) => {
    setUser(username);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView(AppView.LOGIN);
    // Optional: Reset data here if desired
  };

  const updateData = (updates: Partial<InstallationData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  // ---- Sub-Components for Forms (Defined inside for simplicity in this file structure, normally separate) ----

  const MaterialsForm = () => {
    const updateQuantity = (id: string, delta: number) => {
      const newMaterials = data.materials.map(m => {
        if (m.id === id) {
          const newQty = Math.max(0, m.quantity + delta);
          return { ...m, quantity: newQty };
        }
        return m;
      });
      updateData({ materials: newMaterials });
    };

    return (
      <div className="space-y-4">
        {data.materials.map((m) => (
          <div key={m.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-slate-800">{m.name}</h4>
              <span className="text-xs text-slate-400 font-mono uppercase">{m.unit}</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-lg">
              <button 
                onClick={() => updateQuantity(m.id, -1)}
                className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow text-slate-600 font-bold active:bg-slate-100"
              >
                -
              </button>
              <span className="w-8 text-center font-bold text-slate-700">{m.quantity}</span>
              <button 
                onClick={() => updateQuantity(m.id, 1)}
                className="w-8 h-8 flex items-center justify-center bg-secondary rounded-md shadow text-white font-bold active:bg-blue-600"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const ActivitiesForm = () => {
    const toggleActivity = (id: string) => {
      const newActivities = data.activities.map(a => 
        a.id === id ? { ...a, completed: !a.completed } : a
      );
      updateData({ activities: newActivities });
    };

    return (
      <div className="space-y-3">
        {data.activities.map((a) => (
          <button
            key={a.id}
            onClick={() => toggleActivity(a.id)}
            className={`w-full p-4 rounded-xl border flex items-center gap-4 text-left transition-all ${
              a.completed 
                ? "bg-amber-50 border-amber-200 shadow-sm" 
                : "bg-white border-slate-100"
            }`}
          >
            <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
              a.completed ? "bg-accent border-accent" : "border-slate-300"
            }`}>
              {a.completed && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <span className={`font-medium ${a.completed ? "text-amber-900" : "text-slate-600"}`}>
              {a.description}
            </span>
          </button>
        ))}
      </div>
    );
  };

  const VoltagesForm = () => {
    const handleChange = (field: keyof typeof data.voltages, value: string) => {
      updateData({ voltages: { ...data.voltages, [field]: value } });
    };

    const InputField = ({ label, field, placeholder }: { label: string, field: keyof typeof data.voltages, placeholder: string }) => (
      <div>
        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{label}</label>
        <div className="relative">
          <input 
            type="number" 
            value={data.voltages[field]}
            onChange={(e) => handleChange(field, e.target.value)}
            className="w-full pl-4 pr-8 py-3 bg-white border border-slate-200 rounded-xl focus:border-secondary focus:ring-2 focus:ring-blue-100 outline-none text-lg font-mono font-medium"
            placeholder={placeholder}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">V</span>
        </div>
      </div>
    );

    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-secondary rounded-full"></span>
            Fase - Neutro
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <InputField label="L1 - N" field="l1n" placeholder="120" />
            <InputField label="L2 - N" field="l2n" placeholder="120" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-red-500 rounded-full"></span>
            Fase - Fase
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <InputField label="L1 - L2" field="l1l2" placeholder="220" />
          </div>
        </div>
      </div>
    );
  };

  const PhotosForm = () => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const url = URL.createObjectURL(file);
        updateData({ photoPreviewUrl: url });
      }
    };

    return (
      <div className="flex flex-col h-full">
        <div className="flex-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50">
          {data.photoPreviewUrl ? (
            <div className="relative w-full h-full min-h-[300px]">
              <img 
                src={data.photoPreviewUrl} 
                alt="Preview" 
                className="w-full h-full object-contain rounded-lg"
              />
              <button 
                onClick={() => updateData({ photoPreviewUrl: null })}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="text-center">
               <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
               </div>
               <p className="text-slate-500 font-medium mb-4">Tomar foto del medidor instalado</p>
               <label className="bg-secondary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 cursor-pointer active:scale-95 transition-transform inline-block">
                 Abrir Cámara
                 <input 
                   type="file" 
                   accept="image/*" 
                   capture="environment" 
                   onChange={handleFileChange}
                   className="hidden" 
                 />
               </label>
            </div>
          )}
        </div>
        
        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Notas Adicionales</label>
          <textarea
            value={data.notes}
            onChange={(e) => updateData({ notes: e.target.value })}
            className="w-full p-4 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-blue-100 outline-none h-24"
            placeholder="Observaciones sobre la instalación..."
          />
        </div>
      </div>
    );
  };

  const SummaryView = () => {
    const handleGenerateAI = async () => {
      setAiLoading(true);
      const summary = await generateInstallationReport(data);
      updateData({ aiSummary: summary });
      setAiLoading(false);
    };

    const handleFinish = () => {
      alert("Instalación guardada exitosamente (Demo)");
      setCurrentView(AppView.DASHBOARD);
      // Reset logic could go here
    };

    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-primary mb-4 border-b pb-2">Resumen General</h3>
           <div className="space-y-2 text-sm text-slate-600">
             <p><strong className="text-slate-800">Cliente:</strong> {data.clientName || 'N/A'}</p>
             <p><strong className="text-slate-800">Dirección:</strong> {data.address || 'N/A'}</p>
             <p><strong className="text-slate-800">Materiales:</strong> {data.materials.filter(m => m.quantity > 0).length} tipos</p>
             <p><strong className="text-slate-800">Actividades:</strong> {data.activities.filter(a => a.completed).length} completadas</p>
           </div>
        </div>

        {/* AI Report Section */}
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Reporte IA
            </h3>
            {!data.aiSummary && (
               <button 
                 onClick={handleGenerateAI}
                 disabled={aiLoading}
                 className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50"
               >
                 {aiLoading ? 'Generando...' : 'Generar'}
               </button>
            )}
          </div>
          
          {data.aiSummary ? (
            <div className="prose prose-sm text-indigo-800 bg-white/50 p-4 rounded-lg whitespace-pre-wrap">
              {data.aiSummary}
            </div>
          ) : (
            <p className="text-sm text-indigo-400 italic">
              Genera un resumen técnico automático usando Gemini para verificar los datos.
            </p>
          )}
        </div>

        <Button onClick={handleFinish} fullWidth variant="primary" className="bg-green-600 hover:bg-green-700 shadow-green-200">
          Finalizar Instalación
        </Button>
      </div>
    );
  };

  // Main Render Logic
  if (currentView === AppView.LOGIN) {
    return <Login onLogin={handleLogin} />;
  }

  const getTitle = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return `Hola, ${user}`;
      case AppView.FORM_MATERIALS: return 'Materiales';
      case AppView.FORM_ACTIVITIES: return 'Actividades';
      case AppView.FORM_VOLTAGES: return 'Medición de Voltaje';
      case AppView.FORM_PHOTOS: return 'Evidencia Fotográfica';
      case AppView.SUMMARY: return 'Resumen';
      default: return 'Instalaciones';
    }
  };

  return (
    <Layout 
      title={getTitle()} 
      currentView={currentView} 
      onNavigate={setCurrentView}
      onLogout={handleLogout}
    >
      {currentView === AppView.DASHBOARD && (
        <Dashboard data={data} onNavigate={setCurrentView} updateData={updateData} />
      )}
      {currentView === AppView.FORM_MATERIALS && <MaterialsForm />}
      {currentView === AppView.FORM_ACTIVITIES && <ActivitiesForm />}
      {currentView === AppView.FORM_VOLTAGES && <VoltagesForm />}
      {currentView === AppView.FORM_PHOTOS && <PhotosForm />}
      {currentView === AppView.SUMMARY && <SummaryView />}
    </Layout>
  );
};

export default App;