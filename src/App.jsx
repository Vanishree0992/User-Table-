import UserTable from './components/UserTable'

export default function App() {
  return (
    <main className="app">
      <h1>User Table</h1>
      <p className="tagline">A simple table of users (name & age) rendered using <code>React.Fragment</code> with unique keys.</p>
      <UserTable />
      <footer className="footer"><small>Built with Vite + React</small></footer>
    </main>
  )
}
