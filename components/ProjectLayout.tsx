import React, { useState } from 'react';
import { Project, ProjectViewState } from '../types';
import { Checklist } from './Checklist';
import { TemplatesView } from './TemplatesView';

// Reuse icons from App.tsx or import them if moved
const CheckCircleIcon = ({ solid }: { solid?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth={solid ? 0 : 2} className="w-5 h-5">
    {solid ? (
      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    )}
  </svg>
);
const DocumentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
);
const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);
const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

interface ProjectLayoutProps {
  project: Project;
  onBack: () => void;
  onUpdateChecklist: (projectId: string, itemId: string) => void;
}

export const ProjectLayout: React.FC<ProjectLayoutProps> = ({ project, onBack, onUpdateChecklist }) => {
  const [activePhaseId, setActivePhaseId] = useState<string>(project.phases[0]?.id || '');
  const [view, setView] = useState<ProjectViewState>('guide');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const checkedSet = new Set(project.checkedItems);

  const calculatePhaseProgress = (phaseId: string) => {
    const phase = project.phases.find(p => p.id === phaseId);
    if (!phase) return 0;
    
    let total = 0;
    let completed = 0;
    
    phase.steps.forEach(step => {
      step.checklist.forEach(item => {
        total++;
        if (checkedSet.has(item.id)) completed++;
      });
    });
    
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const calculateTotalProgress = () => {
    let total = 0;
    let completed = 0;
    project.phases.forEach(p => p.steps.forEach(s => s.checklist.forEach(i => {
      total++;
      if (checkedSet.has(i.id)) completed++;
    })));
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const activePhase = project.phases.find(p => p.id === activePhaseId);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-30 w-72 bg-white text-slate-900 border-r border-slate-200 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-slate-200">
          <button 
            onClick={onBack}
            className="flex items-center text-xs text-slate-500 hover:text-slate-900 mb-4 transition-colors"
          >
            <BackIcon />
            <span className="ml-1">All Projects</span>
          </button>
          
          <h1 className="text-lg font-bold text-slate-900 truncate" title={project.name}>
            {project.name}
          </h1>
          <p className="text-xs text-slate-500 mt-1">{project.type}</p>
          
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Progress</span>
              <span>{calculateTotalProgress()}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div 
                className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${calculateTotalProgress()}%` }}
              ></div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          {project.phases.map((phase) => {
            const progress = calculatePhaseProgress(phase.id);
            const isComplete = progress === 100;
            const isActive = view === 'guide' && activePhaseId === phase.id;

            return (
              <button
                key={phase.id}
                onClick={() => {
                  setActivePhaseId(phase.id);
                  setView('guide');
                  setIsSidebarOpen(false);
                }}
                className={`w-full text-left px-6 py-3 flex items-center justify-between group transition-colors border-l-4 ${
                  isActive 
                    ? 'bg-indigo-50 border-indigo-600 text-indigo-900' 
                    : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex flex-col flex-1 pr-2">
                  <span className={`text-sm font-medium truncate ${isActive ? 'text-indigo-900' : ''}`}>{phase.title}</span>
                  <span className="text-[10px] opacity-60 mt-0.5 truncate">{phase.subtitle}</span>
                </div>
                <div className="flex items-center">
                  {isComplete ? (
                    <span className="text-green-500">
                      <CheckCircleIcon solid />
                    </span>
                  ) : (
                    <span className="text-xs font-mono text-slate-400 group-hover:text-slate-600">
                      {progress}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 bg-slate-50">
           <button
             onClick={() => {
               setView('templates');
               setIsSidebarOpen(false);
             }}
             className={`w-full flex items-center justify-center space-x-2 p-3 rounded-lg transition-colors ${
               view === 'templates' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
             }`}
           >
             <DocumentIcon />
             <span className="text-sm font-medium">Templates</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden w-full relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shadow-sm z-10">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-md"
            >
              <MenuIcon />
            </button>
            <h2 className="text-lg font-semibold text-slate-800 ml-2 lg:ml-0">
              {view === 'templates' ? 'Documents & Templates' : activePhase?.title}
            </h2>
          </div>
          <div className="hidden sm:block text-sm font-medium text-slate-400">
             {project.name}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-slate-50/50">
          {view === 'templates' ? (
            <TemplatesView />
          ) : (
            <div className="max-w-4xl mx-auto p-4 lg:p-8 animate-in fade-in duration-500">
              {activePhase && (
                <>
                  <div className="mb-8">
                    {activePhase.subtitle && (
                      <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
                        {activePhase.subtitle}
                      </span>
                    )}
                    <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">{activePhase.title}</h1>
                    <p className="text-lg text-slate-600 leading-relaxed border-l-4 border-indigo-200 pl-4 bg-white/50 py-2 rounded-r-lg">
                      {activePhase.description}
                    </p>
                  </div>

                  <div className="space-y-8">
                    {activePhase.steps.map((step) => (
                      <div key={step.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-6">
                          <div className="flex items-baseline justify-between mb-2">
                             <h3 className="text-xl font-bold text-slate-800 flex items-center">
                               <span className="text-indigo-500 opacity-50 mr-2 text-base font-mono">#{step.id}</span>
                               {step.title}
                             </h3>
                          </div>
                          
                          {step.description && (
                            <p className="text-slate-600 mb-6 text-sm">{step.description}</p>
                          )}

                          <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Checklist</h4>
                            <Checklist 
                              items={step.checklist} 
                              checkedItems={checkedSet} 
                              onToggle={(id) => onUpdateChecklist(project.id, id)}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                   <div className="mt-12 flex justify-between items-center py-6 border-t border-slate-200 text-slate-400 text-sm">
                      <p>AI-Generated Plan based on project requirements</p>
                   </div>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};