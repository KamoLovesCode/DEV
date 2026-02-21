import React from 'react';

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface Step {
  id: string;
  title: string;
  description?: string;
  checklist: ChecklistItem[];
  extraContent?: React.ReactNode; 
}

export interface Phase {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  steps: Step[];
}

export interface Template {
  id: string;
  title: string;
  content: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  type: string; // e.g., 'Web App', 'Mobile', 'AI Model'
  createdAt: number;
  phases: Phase[]; // The custom plan for this project
  checkedItems: string[]; // Array of checked ID strings
}

export type ViewState = 'dashboard' | 'project';
export type ProjectViewState = 'guide' | 'templates';