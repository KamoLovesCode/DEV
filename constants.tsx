import React from 'react';
import { Phase, Template } from './types';

export const PHASES: Phase[] = [
  {
    id: 'phase-1',
    title: 'Phase 1: Project Initiation',
    subtitle: 'Week 1-2: Understanding the "Why"',
    description: 'Document project vision, goals, and feasibility before writing a single line of code.',
    steps: [
      {
        id: '1.1',
        title: 'Project Kickoff',
        checklist: [
          { id: '1.1.1', text: 'Schedule meeting with all stakeholders' },
          { id: '1.1.2', text: 'Document project vision and goals' },
          { id: '1.1.3', text: 'Identify key success metrics (KPIs)' },
          { id: '1.1.4', text: 'Define project scope and boundaries' },
          { id: '1.1.5', text: 'Establish communication protocols' },
        ],
      },
      {
        id: '1.2',
        title: 'Stakeholder Analysis',
        description: 'Identify who is involved, their role, influence, and requirements.',
        checklist: [
          { id: '1.2.1', text: 'Complete Stakeholder Register' },
          { id: '1.2.2', text: 'Determine communication frequency for each stakeholder' },
        ],
      },
      {
        id: '1.3',
        title: 'Feasibility Assessment',
        checklist: [
          { id: '1.3.1', text: 'Technical: Can we build this with available technology/resources?' },
          { id: '1.3.2', text: 'Economic: Is the ROI positive? What is the budget?' },
          { id: '1.3.3', text: 'Operational: Can the organization support this after launch?' },
          { id: '1.3.4', text: 'Legal: Are there compliance or regulatory considerations?' },
          { id: '1.3.5', text: 'Schedule: Is the timeline realistic?' },
        ],
      },
      {
        id: '1.4',
        title: 'Initial Documentation',
        checklist: [
          { id: '1.4.1', text: 'Create Project Charter (See Templates)' },
          { id: '1.4.2', text: 'Draft initial timeline with milestones' },
          { id: '1.4.3', text: 'Set up project management tools (Jira/Trello/Asana)' },
          { id: '1.4.4', text: 'Establish version control repository (Git)' },
        ],
      },
    ],
  },
  {
    id: 'phase-2',
    title: 'Phase 2: Requirements Analysis',
    subtitle: 'Week 2-4: Defining the "What"',
    description: 'Gather and categorize requirements to create a solid Software Requirements Specification (SRS).',
    steps: [
      {
        id: '2.1',
        title: 'Requirement Gathering',
        checklist: [
          { id: '2.1.1', text: 'Conduct one-on-one interviews with users' },
          { id: '2.1.2', text: 'Distribute surveys/questionnaires' },
          { id: '2.1.3', text: 'Host workshops or focus groups' },
          { id: '2.1.4', text: 'Perform competitor analysis' },
          { id: '2.1.5', text: 'Analyze existing system documentation' },
        ],
      },
      {
        id: '2.2',
        title: 'Requirement Categorization',
        description: 'Classify requirements into Functional (F) and Non-functional (NF).',
        checklist: [
          { id: '2.2.1', text: 'Create Requirement ID list' },
          { id: '2.2.2', text: 'Assign Priority (MoSCoW method)' },
          { id: '2.2.3', text: 'Define Acceptance Criteria for each requirement' },
        ],
      },
      {
        id: '2.3',
        title: 'Create User Stories',
        description: 'Format: As a [user], I want [goal], So that [benefit].',
        checklist: [
          { id: '2.3.1', text: 'Draft User Stories' },
          { id: '2.3.2', text: 'Define Acceptance Criteria for stories' },
        ],
      },
      {
        id: '2.4',
        title: 'Create Software Requirements Specification (SRS)',
        checklist: [
          { id: '2.4.1', text: 'Write Introduction and Purpose' },
          { id: '2.4.2', text: 'Detail System Features' },
          { id: '2.4.3', text: 'Define External Interface Requirements' },
          { id: '2.4.4', text: 'List Non-functional Requirements' },
          { id: '2.4.5', text: 'Obtain Stakeholder Sign-off' },
        ],
      },
    ],
  },
  {
    id: 'phase-3',
    title: 'Phase 3: System Design',
    subtitle: 'Week 4-6: Creating the "Blueprint"',
    description: 'Architect the solution, design the database, API, and UI/UX before implementation.',
    steps: [
      {
        id: '3.1',
        title: 'High-Level Architecture',
        checklist: [
          { id: '3.1.1', text: 'Choose architectural pattern (Microservices, Monolith, etc.)' },
          { id: '3.1.2', text: 'Create architecture diagram' },
          { id: '3.1.3', text: 'Define major components and interactions' },
          { id: '3.1.4', text: 'Select technology stack with justification' },
        ],
      },
      {
        id: '3.2',
        title: 'Database Design',
        checklist: [
          { id: '3.2.1', text: 'Create Entity-Relationship Diagram (ERD)' },
          { id: '3.2.2', text: 'Define tables, columns, and data types' },
          { id: '3.2.3', text: 'Document relationships and constraints' },
          { id: '3.2.4', text: 'Plan indexing strategy' },
        ],
      },
      {
        id: '3.3',
        title: 'API Design',
        description: 'Document endpoints, methods, requests, responses, and status codes.',
        checklist: [
          { id: '3.3.1', text: 'Define REST/GraphQL endpoints' },
          { id: '3.3.2', text: 'Document Request/Response schemas' },
          { id: '3.3.3', text: 'Create API Specification (OpenAPI/Swagger)' },
        ],
      },
      {
        id: '3.4',
        title: 'UI/UX Design',
        checklist: [
          { id: '3.4.1', text: 'Create user flow diagrams' },
          { id: '3.4.2', text: 'Develop wireframes' },
          { id: '3.4.3', text: 'Design high-fidelity mockups' },
          { id: '3.4.4', text: 'Create interactive prototypes' },
          { id: '3.4.5', text: 'Document design system (colors, fonts, components)' },
        ],
      },
      {
        id: '3.5',
        title: 'Infrastructure Planning',
        checklist: [
          { id: '3.5.1', text: 'Select Cloud Provider (AWS, Azure, GCP)' },
          { id: '3.5.2', text: 'Design CI/CD pipeline' },
          { id: '3.5.3', text: 'Define monitoring and logging strategy' },
          { id: '3.5.4', text: 'Review Security Architecture' },
        ],
      },
    ],
  },
  {
    id: 'phase-4',
    title: 'Phase 4: Implementation',
    subtitle: 'Week 6-14: Building the Software',
    description: 'Code execution following Agile principles, TDD, and rigorous code reviews.',
    steps: [
      {
        id: '4.1',
        title: 'Environment Setup',
        checklist: [
          { id: '4.1.1', text: 'Set up local development environment' },
          { id: '4.1.2', text: 'Configure IDE plugins' },
          { id: '4.1.3', text: 'Establish coding standards' },
          { id: '4.1.4', text: 'Set up linters, formatters, and pre-commit hooks' },
        ],
      },
      {
        id: '4.2',
        title: 'Sprint Planning',
        description: 'Recurring task for every 2-week sprint.',
        checklist: [
          { id: '4.2.1', text: 'Perform backlog grooming and prioritization' },
          { id: '4.2.2', text: 'Define Sprint Goal' },
          { id: '4.2.3', text: 'Break down user stories into tasks' },
          { id: '4.2.4', text: 'Establish Definition of Done' },
        ],
      },
      {
        id: '4.3',
        title: 'Development Workflow',
        checklist: [
          { id: '4.3.1', text: 'Hold daily standup meetings' },
          { id: '4.3.2', text: 'Write tests first (TDD)' },
          { id: '4.3.3', text: 'Commit often with meaningful messages' },
          { id: '4.3.4', text: 'Submit Pull Requests (PRs) for review' },
          { id: '4.3.5', text: 'Merge after approval' },
        ],
      },
      {
        id: '4.4',
        title: 'Code Quality',
        checklist: [
          { id: '4.4.1', text: 'Write unit tests (aim for 80%+ coverage)' },
          { id: '4.4.2', text: 'Run static analysis tools' },
          { id: '4.4.3', text: 'Perform dependency updates' },
          { id: '4.4.4', text: 'Refactor technical debt' },
        ],
      },
      {
        id: '4.5',
        title: 'Integration',
        checklist: [
          { id: '4.5.1', text: 'Set up automated builds' },
          { id: '4.5.2', text: 'Run test suites automatically on commit' },
          { id: '4.5.3', text: 'Generate code coverage reports' },
          { id: '4.5.4', text: 'Enforce quality gates' },
        ],
      },
    ],
  },
  {
    id: 'phase-5',
    title: 'Phase 5: Testing',
    subtitle: 'Week 14-16: Ensuring Quality',
    description: 'Comprehensive testing strategy from unit tests to User Acceptance Testing (UAT).',
    steps: [
      {
        id: '5.1',
        title: 'Test Planning',
        checklist: [
          { id: '5.1.1', text: 'Create test strategy document' },
          { id: '5.1.2', text: 'Define test environments' },
          { id: '5.1.3', text: 'Prepare test data' },
          { id: '5.1.4', text: 'Set up automation framework' },
        ],
      },
      {
        id: '5.2',
        title: 'Test Execution',
        checklist: [
          { id: '5.2.1', text: 'Verify Unit Tests pass' },
          { id: '5.2.2', text: 'Perform Integration Testing (APIs, DB)' },
          { id: '5.2.3', text: 'Conduct System Testing (E2E, Security, Perf)' },
          { id: '5.2.4', text: 'Facilitate User Acceptance Testing (UAT)' },
        ],
      },
      {
        id: '5.3',
        title: 'Defect Management',
        checklist: [
          { id: '5.3.1', text: 'Document bugs in tracking system' },
          { id: '5.3.2', text: 'Assign severity and priority' },
          { id: '5.3.3', text: 'Retest fixes' },
          { id: '5.3.4', text: 'Close resolved issues' },
        ],
      },
    ],
  },
  {
    id: 'phase-6',
    title: 'Phase 6: Deployment',
    subtitle: 'Week 16-17: Going Live',
    description: 'Executing the launch plan and verifying production health.',
    steps: [
      {
        id: '6.1',
        title: 'Deployment Planning',
        checklist: [
          { id: '6.1.1', text: 'Choose strategy (Blue-Green, Canary, etc.)' },
          { id: '6.1.2', text: 'Create deployment checklist' },
          { id: '6.1.3', text: 'Prepare rollback plan' },
          { id: '6.1.4', text: 'Schedule deployment window' },
        ],
      },
      {
        id: '6.2',
        title: 'Pre-Deployment Checks',
        checklist: [
          { id: '6.2.1', text: 'Ensure all tests pass' },
          { id: '6.2.2', text: 'Update documentation' },
          { id: '6.2.3', text: 'Backup current system' },
          { id: '6.2.4', text: 'Configure monitoring tools' },
        ],
      },
      {
        id: '6.3',
        title: 'Deployment Execution',
        checklist: [
          { id: '6.3.1', text: 'Deploy to Staging & Smoke Test' },
          { id: '6.3.2', text: 'Deploy to Production' },
          { id: '6.3.3', text: 'Monitor deployment logs' },
          { id: '6.3.4', text: 'Run post-deployment validation' },
        ],
      },
      {
        id: '6.4',
        title: 'Post-Deployment',
        checklist: [
          { id: '6.4.1', text: 'Monitor system intensely for 24-48 hours' },
          { id: '6.4.2', text: 'Update project status to Live' },
          { id: '6.4.3', text: 'Notify stakeholders' },
        ],
      },
    ],
  },
  {
    id: 'phase-7',
    title: 'Phase 7: Maintenance',
    subtitle: 'Week 17+: Continuous Improvement',
    description: 'Long-term support, monitoring, and iterative improvement.',
    steps: [
      {
        id: '7.1',
        title: 'Production Support',
        checklist: [
          { id: '7.1.1', text: 'Establish support rotation' },
          { id: '7.1.2', text: 'Create runbooks for common issues' },
          { id: '7.1.3', text: 'Set alerting thresholds' },
        ],
      },
      {
        id: '7.2',
        title: 'Monitoring & Analytics',
        checklist: [
          { id: '7.2.1', text: 'Track Performance metrics (Response time, errors)' },
          { id: '7.2.2', text: 'Track Business metrics (Adoption, usage)' },
          { id: '7.2.3', text: 'Track Infrastructure metrics (CPU, Cost)' },
        ],
      },
      {
        id: '7.3',
        title: 'Continuous Improvement',
        checklist: [
          { id: '7.3.1', text: 'Gather user feedback regularly' },
          { id: '7.3.2', text: 'Prioritize bug fixes and enhancements' },
          { id: '7.3.3', text: 'Plan regular iterations' },
        ],
      },
      {
        id: '7.4',
        title: 'Documentation',
        checklist: [
          { id: '7.4.1', text: 'Keep architecture diagrams current' },
          { id: '7.4.2', text: 'Update API documentation' },
          { id: '7.4.3', text: 'Maintain knowledge base' },
          { id: '7.4.4', text: 'Document lessons learned' },
        ],
      },
    ],
  },
];

export const TEMPLATES: Template[] = [
  {
    id: 'project-charter',
    title: 'Project Charter',
    content: `PROJECT CHARTER

1. Project Title:
2. Project Sponsor:
3. Project Manager/Lead Developer:
4. Project Start Date:
5. Project End Date:
6. Project Objectives:
7. Success Criteria:
8. Scope (Inclusions):
9. Scope (Exclusions):
10. Key Deliverables:
11. Key Stakeholders:
12. Budget:
13. Risks:
14. Assumptions:
15. Constraints:
16. Approval:

Signature: ___________________ Date: _________`,
  },
  {
    id: 'bug-report',
    title: 'Bug Report',
    content: `BUG REPORT

ID: [Automatically generated]
Title: [Brief description]
Status: [New/Open/In Progress/Resolved/Closed]
Priority: [Critical/High/Medium/Low]
Severity: [Blocker/Major/Minor/Trivial]
Environment: [Production/Staging/Development]
Browser/Device: [If applicable]
Reporter: [Name]
Date Reported: [Date]

DESCRIPTION:
[Detailed description of the issue]

STEPS TO REPRODUCE:
1.
2.
3.

EXPECTED RESULT:
[What should happen]

ACTUAL RESULT:
[What actually happens]

ATTACHMENTS:
[Screenshots, logs, etc.]

DEVELOPER NOTES:
[Technical details, root cause]

RESOLUTION:
[How it was fixed]
Date Resolved: [Date]`,
  },
  {
    id: 'release-notes',
    title: 'Release Notes',
    content: `RELEASE NOTES

Version: [x.x.x]
Release Date: [Date]
Release Type: [Major/Minor/Patch]

OVERVIEW:
[Brief description of release]

NEW FEATURES:
• [Feature 1]
• [Feature 2]

IMPROVEMENTS:
• [Improvement 1]
• [Improvement 2]

BUG FIXES:
• [Bug fix 1 - Reference ticket]
• [Bug fix 2 - Reference ticket]

KNOWN ISSUES:
• [Issue 1]
• [Issue 2]

UPGRADE INSTRUCTIONS:
[Any special steps needed]

ROLLBACK PROCEDURE:
[Steps to rollback if needed]`,
  },
];
