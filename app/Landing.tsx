'use client'

import { useState } from 'react'
import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  Building2,
  Users,
  CalendarDays,
  Wallet,
  ChartColumn,
  Check,
  LayoutDashboard,
  Settings2,
  Download,
  Plus,
  UserPlus,
} from 'lucide-react'
import { Brand } from './Brand'
const guide = '/Fynkrew-Employer-Guide.pdf'

const lessons = [
  {
    title: 'Create your workspace',
    icon: Building2,
    heading: 'Set up your company',
    steps: [
      'Select Create workspace. Enter your name and work email, then add your company details and choose a password.',
      'Open the verification email, select Verify email and sign in. Check the company name at the top of Overview.',
      'Go to Settings → Company details. Review your office and work mode, then select Save changes.',
    ],
    tip: 'Joining an existing company? Open your personal invitation link and select Accept invitation. Use the email address your owner invited.',
  },
  {
    title: 'Invite your team',
    icon: UserPlus,
    heading: 'Give colleagues dashboard access',
    steps: [
      'As the company owner, open Settings → Team access. Enter your colleague’s work email.',
      'Select the roles they need. An HR Manager can manage employee records. A Payroll Officer prepares payroll, and a Finance Manager can review it.',
      'Check the permissions, select Send invitation and confirm. Look under Members after your colleague accepts.',
    ],
    tip: 'Invitations expire after seven days. Use Team access to revoke a pending invitation or update an existing member’s roles.',
  },
  {
    title: 'Add employees',
    icon: Users,
    heading: 'Build your employee directory',
    steps: [
      'Open Departments and save a department. Review Workforce setup before creating employee profiles.',
      'Go to Employees → Add employee. Choose Enter details manually or Invite to self-service to create a private onboarding link.',
      'For a group, use Import CSV → Download template. Fill in existing department names, upload the file and review the preview before importing.',
    ],
    tip: 'Creating an employee record does not grant access to the employer dashboard. Only the company owner can invite dashboard users.',
  },
  {
    title: 'Manage leave',
    icon: CalendarDays,
    heading: 'Review time off',
    steps: [
      'Open Leave → Leave types → Add policy. Enter the policy details and select Save policy.',
      'Use Create leave to record a request, or Generate link to let the employee submit a request.',
      'Open Leave request history. Check the dates and supporting documents, then approve or decline if authorized.',
    ],
    tip: 'Check Upcoming leave before approving overlapping dates so you know who will be available.',
  },
  {
    title: 'Prepare payroll',
    icon: Wallet,
    heading: 'Try a practice payroll',
    steps: [
      'Use synthetic employee details. Open Payroll, choose the month and review gross pay, deductions and net pay. Select employees marked Ready.',
      'Use Local simulation, choose a future payment time and select Save draft. Open Payroll history, review the draft and submit it.',
      'A different authorized reviewer checks the run and approves or rejects it. For a manual simulation, select Process when due and review the payslips.',
    ],
    tip: 'Simulations and Paystack tests use separate balances. Neither pays real salaries. Never enter real bank details during testing.',
  },
  {
    title: 'Download reports',
    icon: ChartColumn,
    heading: 'Find a report for the right period',
    steps: [
      'Open Reports and select a report available to your role. Payroll, tax and pension reports include completed runs.',
      'Choose the date range and select Apply filters. Include the first day of each payroll month you want to review.',
      'Check the results, then select Download CSV for a spreadsheet or Download PDF for a printable report.',
    ],
    tip: 'Employee reports use joining dates. Leave reports include full requests that overlap the selected dates.',
  },
]
const questions = [
  [
    'I received an invitation. Should I create a workspace?',
    'Use the link in your invitation to join the existing company. Enter the invited email address and your existing password, or create a password if you’re new. Select Accept invitation, then sign in.',
  ],
  [
    'Why can’t I see a menu or action?',
    'Check the company name on Overview. The available tools depend on your roles and company plan. Ask your company owner to review Settings → Team access.',
  ],
  [
    'How do I reset my password?',
    'On the sign-in screen, select Forgot password? and enter your work email. Select Request reset, then copy the user ID and reset code from the email and choose a new password.',
  ],
  [
    'How can I protect my account?',
    'Open Security → Set up authenticator. Follow the prompts and keep your recovery codes offline. Review active sessions and revoke any device you don’t recognize.',
  ],
]
function Preview() {
  return (
    <div className="lp-art" aria-hidden="true">
      <div className="lp-orbit" />
      <div className="lp-window">
        <div className="lp-rail">
          <Brand />
          {[LayoutDashboard, Users, CalendarDays, Wallet, Settings2].map((Icon) => (
            <Icon key={Icon.displayName} size={17} />
          ))}
        </div>
        <div className="lp-screen">
          <div className="lp-line">
            Overview <span>AO</span>
          </div>
          <div className="lp-plot">
            <small>Monthly payroll</small>
            <strong>₦4,850,000</strong>
            <div className="lp-bars">
              {[39, 58, 46, 70, 63, 92].map((height, i) => (
                <div key={i}>
                  <i style={{ height: height + '%' }} />
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}
                </div>
              ))}
            </div>
          </div>
          <div className="lp-line">
            Employees <b>24</b>
          </div>
        </div>
      </div>
      <div className="lp-float">
        <Check size={23} />
        <div>
          Payroll submitted<small>Awaiting approval</small>
        </div>
      </div>
      <svg className="lp-spark" viewBox="0 0 100 100">
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d="M50 3V97"
            stroke="currentColor"
            strokeWidth="10"
            transform={'rotate(' + i * 22.5 + ' 50 50)'}
          />
        ))}
      </svg>
      <small className="lp-sample">Sample workspace</small>
    </div>
  )
}
export function Landing({appOrigin}:{appOrigin:string}) {
  const [index, choose] = useState(0)
  const lesson = lessons[index]
  return (
    <div className="lp">
      <header>
        <a href="/" aria-label="Fynkrew home">
          <Brand />
        </a>
        <nav aria-label="Page sections">
          <a href="#walkthrough">How it works</a>
          <a href="#questions">FAQs</a>
          <a href="/guide/">
            <BookOpen size={17} />
            User guide
          </a>
        </nav>
        <div>
          <a href={appOrigin+'/signin'}>Sign in</a>
          <a className="lp-button" href={appOrigin+'/register'}>
            Get started <ArrowRight size={16} />
          </a>
        </div>
      </header>
      <main>
        <div className="lp-hero">
          <div>
            <h1>
              People &amp; payroll,
              <br />
              <em>step by step.</em>
            </h1>
            <p>
              Learn how to set up your company, manage employee records and prepare your first payroll in
              Fynkrew.
            </p>
            <div className="lp-actions">
              <a className="lp-button" href="#walkthrough">
                Start the tour <ArrowDown size={18} />
              </a>
              <a href={appOrigin+'/register'}>
                Create workspace <ArrowRight size={17} />
              </a>
            </div>
            <small>
              Invited by your company? <a href="#questions">See how to join</a>
            </small>
          </div>
          <Preview />
        </div>
        <section id="walkthrough">
          <div className="lp-inner">
            <div className="lp-section">
              <h2>How to use Fynkrew</h2>
              <a href={guide} download="Fynkrew-Employer-Guide.pdf">
                <Download size={17} /> Download guide (PDF)
              </a>
            </div>
            <div className="lp-tour">
              <div className="lp-topics">
                {lessons.map(({ title, icon: Icon }, i) => (
                  <button key={title} aria-pressed={i === index} onClick={() => choose(i)}>
                    <Icon size={19} />
                    {title}
                  </button>
                ))}
              </div>
              <label className="lp-select">
                Choose a task
                <select value={index} onChange={(e) => choose(Number(e.target.value))}>
                  {lessons.map(({ title }, i) => (
                    <option key={title} value={i}>
                      {title}
                    </option>
                  ))}
                </select>
              </label>
              <article aria-live="polite">
                <h3>{lesson.heading}</h3>
                <ol>
                  {lesson.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p>{lesson.tip}</p>
                <div className="lp-section">
                  <span>
                    {index + 1} of {lessons.length}
                  </span>
                  {index < lessons.length - 1 ? (
                    <button onClick={() => choose(index + 1)}>
                      Next task <ArrowRight size={17} />
                    </button>
                  ) : (
                    <a href={appOrigin+'/signin'}>
                      Sign in <ArrowRight size={17} />
                    </a>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="questions">
          <h2>Common questions</h2>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>
      <footer>
        <Brand />
        <a href={appOrigin+'/signin'}>
          Sign in to Fynkrew <ArrowRight size={17} />
        </a>
      </footer>
    </div>
  )
}
