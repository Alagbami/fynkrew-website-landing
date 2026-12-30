import { Landing } from './Landing'

export default function Home() {
  const app = new URL(process.env.EMPLOYER_ORIGIN || 'http://localhost:5173')
  const local = ['localhost', '127.0.0.1'].includes(app.hostname)
  if (app.username || app.password || app.pathname !== '/' || app.search || app.hash ||
      !(app.protocol === 'https:' || (local && app.protocol === 'http:'))) {
    throw new Error('Use an HTTPS employer origin or a local development URL.')
  }
  return <Landing appOrigin={app.origin} />
}
