import React from 'react';
import { AppView, InstallationData } from '../types';

interface DashboardProps {
  data: InstallationData;
  onNavigate: (view: AppView) => void;
  updateData: (updates: Partial<InstallationData>) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, onNavigate, updateData }) => {
  
  // Calculate completion percentages purely for visual feedback
  const materialsCount = data.materials.filter(m => m.quantity > 0).length;
  const activitiesCount = data.activities.filter(a => a.completed).length;
  const totalActivities = data.activities.length;
  const hasPhotos = !!data.photoPreviewUrl;
  const hasVoltages = !!data.voltages.l1n;

  const MenuItem = ({ 
    icon, 
    title, 
    subtitle, 
    view,
    statusColor
  }: { 
    icon: React.ReactNode, 
    title: string, 
    subtitle: string, 
    view: AppView,
    statusColor: string
  }) => (
    <button 
      onClick={() => onNavigate(view)}
      className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 w-full text-left transition-all hover:shadow-md active:scale-98"
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${statusColor} text-white`}>
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Client Info Card */}
      <div className="bg-gradient-to-br from-primary to-slate-800 text-white p-6 rounded-3xl shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Orden de Servicio</p>
            <h2 className="text-2xl font-bold mt-1">#4829-23</h2>
          </div>
          <span className="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full font-medium">En Progreso</span>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-slate-400 text-xs block">Cliente</label>
            <input 
              type="text" 
              value={data.clientName}
              onChange={(e) => updateData({ clientName: e.target.value })}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 w-full text-sm text-white focus:outline-none focus:bg-white/20 transition-colors"
              placeholder="Nombre del Cliente"
            />
          </div>
          <div>
            <label className="text-slate-400 text-xs block">Dirección</label>
            <input 
              type="text" 
              value={data.address}
              onChange={(e) => updateData({ address: e.target.value })}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 w-full text-sm text-white focus:outline-none focus:bg-white/20 transition-colors"
              placeholder="Dirección de instalación"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <MenuItem 
          view={AppView.FORM_MATERIALS}
          title="Materiales"
          subtitle={`${materialsCount} items registrados`}
          statusColor={materialsCount > 0 ? "bg-secondary" : "bg-slate-300"}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>}
        />
        
        <MenuItem 
          view={AppView.FORM_ACTIVITIES}
          title="Actividades"
          subtitle={`${activitiesCount}/${totalActivities} completadas`}
          statusColor={activitiesCount > 0 ? "bg-accent" : "bg-slate-300"}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>}
        />

        <MenuItem 
          view={AppView.FORM_VOLTAGES}
          title="Voltajes"
          subtitle={hasVoltages ? "Datos registrados" : "Pendiente"}
          statusColor={hasVoltages ? "bg-red-500" : "bg-slate-300"}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
        />

        <MenuItem 
          view={AppView.FORM_PHOTOS}
          title="Fotos"
          subtitle={hasPhotos ? "Foto capturada" : "Sin fotos"}
          statusColor={hasPhotos ? "bg-purple-500" : "bg-slate-300"}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
      </div>

      <button 
        onClick={() => onNavigate(AppView.SUMMARY)}
        className="w-full mt-6 bg-primary text-white py-4 rounded-xl shadow-lg shadow-slate-300 font-bold text-lg active:scale-95 transition-transform"
      >
        Revisar y Finalizar
      </button>
    </div>
  );
};