import '@fontsource-variable/dm-sans/index.css'
import './globals.css'

export const metadata = {
  title: 'Fynkrew | People & Payroll',
  description: 'Set up your company, manage employee records, review leave and prepare payroll with Fynkrew.',
  referrer: 'no-referrer',
}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
