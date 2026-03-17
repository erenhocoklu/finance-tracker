import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getAccountsByUser, createAccount, deleteAccount } from '../api/api'

function Dashboard() {
    const { userId } = useParams()
    const navigate = useNavigate()
    const [accounts, setAccounts] = useState([])
    const [accountName, setAccountName] = useState('')
    const [accountType, setAccountType] = useState('CHECKING')
    const [balance, setBalance] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        fetchAccounts()
    }, [])

    const fetchAccounts = async () => {
        try {
            const response = await getAccountsByUser(userId)
            setAccounts(response.data)
        } catch (err) {
            setError('Failed to load accounts')
        }
    }

    const handleCreate = async () => {
        if (!accountName || !balance) {
            setError('Please fill in all fields')
            return
        }
        try {
            await createAccount(userId, {
                accountName,
                accountType,
                balance: parseFloat(balance)
            })
            setAccountName('')
            setBalance('')
            setError('')
            fetchAccounts()
        } catch (err) {
            setError('Failed to create account')
        }
    }

    const handleDelete = async (accountId) => {
        try {
            await deleteAccount(userId, accountId)
            fetchAccounts()
        } catch (err) {
            setError('Failed to delete account')
        }
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button
                onClick={() => navigate('/users')}
                style={{ marginBottom: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}
            >
                ← Back to Users
            </button>

            <h1>Dashboard</h1>

            {/* Create account form */}
            <div style={{
                background: '#f7f7f7',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '30px'
            }}>
                <h2>Create Account</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input
                        placeholder="Account Name"
                        value={accountName}
                        onChange={(e) => setAccountName(e.target.value)}
                        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <select
                        value={accountType}
                        onChange={(e) => setAccountType(e.target.value)}
                        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    >
                        <option value="CHECKING">Checking</option>
                        <option value="SAVINGS">Savings</option>
                        <option value="CREDIT_CARD">Credit Card</option>
                        <option value="CASH">Cash</option>
                    </select>
                    <input
                        placeholder="Initial Balance"
                        type="number"
                        value={balance}
                        onChange={(e) => setBalance(e.target.value)}
                        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <button
                        onClick={handleCreate}
                        style={{
                            padding: '8px 16px',
                            background: '#1a1a2e',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Create
                    </button>
                </div>
            </div>

            {/* Accounts list */}
            <h2>Your Accounts</h2>
            {accounts.map(account => (
                <div key={account.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px',
                    marginBottom: '10px',
                    background: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>
                    <div>
                        <strong>{account.accountName}</strong>
                        <span style={{ 
                            color: '#666', 
                            marginLeft: '10px',
                            fontSize: '0.85em'
                        }}>
                            {account.accountType}
                        </span>
                        <span style={{ 
                            marginLeft: '15px',
                            color: account.balance < 0 ? '#e53e3e' : '#38a169',
                            fontWeight: 'bold'
                        }}>
                            ${account.balance.toFixed(2)}
                        </span>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => navigate(`/transactions/${userId}/${account.id}`)}
                            style={{
                                padding: '6px 12px',
                                background: '#4CAF50',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Transactions
                        </button>
                        <button
                            onClick={() => navigate(`/budgets/${userId}`)}
                            style={{
                                padding: '6px 12px',
                                background: '#3182ce',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Budgets
                        </button>
                        <button
                            onClick={() => handleDelete(account.id)}
                            style={{
                                padding: '6px 12px',
                                background: '#e53e3e',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Dashboard