export interface Service {
  icon:  string
  title: string
  desc:  string
  tags:  string[]
}

/* lucide-react icon names */
export const services: Service[] = [
  {
    icon:  'Workflow',
    title: 'Operations & Strategy',
    desc:  'Design SOPs, performance frameworks and operating cadences that let teams scale without breaking. Turn ambiguity into repeatable systems.',
    tags:  ['SOPs', 'Process Design', 'Change Mgmt'],
  },
  {
    icon:  'LineChart',
    title: 'Finance & P&L',
    desc:  'Own end-to-end financial operations — budgeting, P&L, cash flow, reconciliation and monthly close — keeping growth fiscally disciplined.',
    tags:  ['P&L', 'Budgeting', 'Financial Close'],
  },
  {
    icon:  'Users',
    title: 'People & HR',
    desc:  'Build the full employee lifecycle: talent acquisition, onboarding, performance and retention. Scale headcount while keeping culture intact.',
    tags:  ['Talent', 'Onboarding', 'Performance'],
  },
  {
    icon:  'ShieldCheck',
    title: 'Compliance & Risk',
    desc:  'Stand up compliance frameworks and audit readiness — SOC 2 Type II, ISO 27001, payroll and statutory — materially cutting regulatory risk.',
    tags:  ['SOC 2', 'ISO 27001', 'Policy'],
  },
  {
    icon:  'Cpu',
    title: 'HRIS & Automation',
    desc:  'Digitise workflows with HRIS platforms and automation, eliminating operational bottlenecks and lifting data integrity across the org.',
    tags:  ['HRIS', 'Automation', 'Dashboards'],
  },
  {
    icon:  'BarChart3',
    title: 'Analytics & BI',
    desc:  'Build KPI/KRA dashboards and reporting cadences that give leadership real-time, decision-grade business intelligence.',
    tags:  ['KPIs', 'Reporting', 'Insights'],
  },
]
