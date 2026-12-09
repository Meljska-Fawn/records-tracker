import styles from './App.module.css'
import { NewRequestForm } from './components/NewRequestForm'
import { RequestList } from './components/RequestList'
import { StatusFilter } from './components/StatusFilter'

export default function App() {
  return (
    <main className={styles.page}>
      <h1>Records requests</h1>

      <section className={styles.section}>
        <h2>New request</h2>
        <NewRequestForm />
      </section>

      <section className={styles.section}>
        <h2>Requests</h2>
        <StatusFilter />
        <RequestList />
      </section>
    </main>
  )
}
