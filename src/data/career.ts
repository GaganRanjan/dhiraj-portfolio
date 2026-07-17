export interface CareerItem {
  role:        string
  company:     string
  period:      string
  duration:    string
  location:    string
  description: string
  highlights:  string[]
  current?:    boolean
}

export const career: CareerItem[] = [
  {
    role:        'Director of Operations',
    company:     'Nixet Technology Pvt Ltd',
    period:      'Dec 2025 — Present',
    duration:    'Current',
    location:    'Bangalore, India',
    description: 'Own operational strategy and full P&L for a fast-scaling technology org.',
    highlights: [
      'Design operational policies, SOPs & performance frameworks across departments',
      'Lead cross-functional teams — aligning operations, product & people for scale',
      'Own full P&L: revenue tracking, expense management & monthly financial close',
      'Stand up KPI dashboards giving leadership actionable business intelligence',
    ],
    current: true,
  },
  {
    role:        'Head HR',
    company:     'Compliance Innovation India Pvt Ltd',
    period:      'Dec 2022 — Nov 2025',
    duration:    '3 yrs',
    location:    'Bangalore, India',
    description: 'Built the people function end-to-end, scaling the workforce 3x to 90+.',
    highlights: [
      'Drove 3x workforce growth — 30 to 90+ employees',
      'Cleared SOC 2 Type II & ISO 27001 audit readiness on the HR side',
      'Built HRIS, payroll & compliance frameworks reducing legal risk',
      'Served as PM & QA for securegate.ai during a critical delivery phase',
    ],
  },
  {
    role:        'Payroll & Accounts Clerk',
    company:     'IMA',
    period:      'Jul 2021 — Dec 2022',
    duration:    '1.5 yrs',
    location:    'Dehradun, India',
    description: 'Ran payroll and statutory compliance for 200+ government employees.',
    highlights: [
      'Processed monthly payroll for 200+ employees within payroll regulations',
      'Managed PF, gratuity & statutory benefit claims with government bodies',
      'Maintained cashbooks, service books & supported internal audits',
    ],
  },
  {
    role:        'Finance & Accounting Specialist',
    company:     'Aditya Birla Housing Finance Ltd',
    period:      'May 2018 — Dec 2019',
    duration:    '1.5 yrs',
    location:    'Dehradun, India',
    description: 'Executed financial reporting, reconciliation and regulatory compliance.',
    highlights: [
      'Financial reporting, account reconciliation & regulatory compliance',
      'Supported auditing and internal controls for record integrity',
      'Partnered with ops & finance on budgeting and cost management',
    ],
  },
]
