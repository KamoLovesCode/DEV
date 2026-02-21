import React, { useState, useEffect } from 'react';
import { Project, ViewState } from './types';
import { Dashboard } from './components/Dashboard';
import { ProjectLayout } from './components/ProjectLayout';
import { generateProjectPlan } from './utils/ai';
import { v4 as uuidv4 } from 'uuid'; // Since we can't install packages, I'll use a simple random ID generator

// Simple UUID fallback since we can't install uuid
const simpleId = () => Math.random().toString(36).substring(2, 9);

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>('dashboard');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [creationError, setCreationError] = useState<string | null>(null);
  
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('devProcessProjects');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('devProcessProjects', JSON.stringify(projects));
  }, [projects]);

  const handleCreateProject = async (name: string, description: string, type: string) => {
    setIsCreatingProject(true);
    setCreationError(null);
    
    try {
      // Call AI to generate plan
      const generatedPhases = await generateProjectPlan(name, description, type);

      const newProject: Project = {
        id: simpleId(),
        name,
        description,
        type,
        createdAt: Date.now(),
        phases: generatedPhases,
        checkedItems: []
      };

      setProjects(prev => [newProject, ...prev]);
      setActiveProject(newProject);
      setViewState('project');
    } catch (error: any) {
      setCreationError(error.message || "An unexpected error occurred while creating the project plan.");
    } finally {
      setIsCreatingProject(false);
    }
  };

  const handleUpdateChecklist = (projectId: string, itemId: string) => {
    setProjects(prevProjects => 
      prevProjects.map(p => {
        if (p.id !== projectId) return p;
        
        const newChecked = p.checkedItems.includes(itemId)
          ? p.checkedItems.filter(id => id !== itemId)
          : [...p.checkedItems, itemId];
          
        return { ...p, checkedItems: newChecked };
      })
    );
    
    // Also update active project reference to reflect changes immediately in UI
    if (activeProject && activeProject.id === projectId) {
       setActiveProject(prev => {
          if (!prev) return null;
          const newChecked = prev.checkedItems.includes(itemId)
            ? prev.checkedItems.filter(id => id !== itemId)
            : [...prev.checkedItems, itemId];
          return { ...prev, checkedItems: newChecked };
       });
    }
  };

  if (viewState === 'dashboard' || !activeProject) {
    return (
      <Dashboard 
        projects={projects}
        onSelectProject={(p) => {
          setActiveProject(p);
          setViewState('project');
        }}
        onCreateProject={handleCreateProject}
        isCreating={isCreatingProject}
        error={creationError}
        clearError={() => setCreationError(null)}
      />
    );
  }

  return (
    <ProjectLayout 
      project={activeProject}
      onBack={() => {
        setActiveProject(null);
        setViewState('dashboard');
      }}
      onUpdateChecklist={handleUpdateChecklist}
    />
  );
};

export default App;