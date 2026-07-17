export interface Initiative {
  icon:        string
  title:       string
  metric:      string
  metricLabel: string
  description: string
  tags:        string[]
}

/* lucide-react icon names */
export const initiatives: Initiative[] = [
  {
    icon:        'TrendingUp',
    title:       'Scaled a Workforce 3x',
    metric:      '90+',
    metricLabel: 'Employees',
    description: 'Built people operations from the ground up, driving 3x headcount growth (30 → 90+) while protecting culture and retention.',
    tags:        ['Talent', 'People Ops', 'Scaling'],
  },
  {
    icon:        'ShieldCheck',
    title:       'Audit Readiness Cleared',
    metric:      '2',
    metricLabel: 'Certifications',
    description: 'Led HR-side readiness to successfully clear SOC 2 Type II and ISO 27001, materially reducing legal and regulatory risk.',
    tags:        ['SOC 2', 'ISO 27001', 'Compliance'],
  },
  {
    icon:        'Wallet',
    title:       'Full P&L Ownership',
    metric:      '100%',
    metricLabel: 'Cost-Centre',
    description: 'Own revenue tracking, expense management and monthly financial close, keeping a fast-scaling org fiscally disciplined.',
    tags:        ['P&L', 'Budgeting', 'Close'],
  },
  {
    icon:        'Receipt',
    title:       'Government Payroll at Scale',
    metric:      '200+',
    metricLabel: 'Employees Paid',
    description: 'Processed and disbursed monthly salaries for 200+ government employees in full compliance with payroll and tax regulations.',
    tags:        ['Payroll', 'Statutory', 'Tax'],
  },
  {
    icon:        'Bot',
    title:       'QA & Delivery for securegate.ai',
    metric:      '1',
    metricLabel: 'Critical Launch',
    description: 'Stepped in as Project Manager and QA during a critical delivery phase, ensuring quality standards and cross-functional alignment.',
    tags:        ['PM', 'QA', 'AI Product'],
  },
  {
    icon:        'Zap',
    title:       'Bottlenecks Automated Away',
    metric:      '↑',
    metricLabel: 'Efficiency',
    description: 'Identified and eliminated operational bottlenecks through workflow automation and standardised documentation across departments.',
    tags:        ['Automation', 'Efficiency', 'Docs'],
  },
]
