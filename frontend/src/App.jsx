import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Users from './pages/Users'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Budgets from './pages/Budgets'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/users" />} />
          <Route path="/users" element={<Users />} />
          <Route path="/dashboard/:userId" element={<Dashboard />} />
          <Route path="/transactions/:userId/:accountId" element={<Transactions />} />
          <Route path="/budgets/:userId" element={<Budgets />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App