import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
    getTransactionsByAccount,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getCategories
} from '../api/api'

function Transactions() {
    const { userId, accountId } = useParams()
    const navigate = useNavigate()

    const [transactions, setTransactions] = useState([])
    const [categories, setCategories] = useState([])
    const [error, setError] = useState('')

    // Create form state
    const [type, setType] = useState('EXPENSE')
    const [description, setDescription] = useState('')
    const [amount, setAmount] = useState('')
    const [date, setDate] = useState('')
    const [categoryId, setCategoryId] = useState('')

    // Edit state
    const [editingId, setEditingId] = useState(null)
    const [editData, setEditData] = useState({})

    useEffect(() => {
        fetchTransactions()
        fetchCategories()
    }, [])

    const fetchTransactions = async () => {
        try {
            const response = await getTransactionsByAccount(userId, accountId)
            setTransactions(response.data)
        } catch (err) {
            setError('Failed to load transactions')
        }
    }

    const fetchCategories = async () => {
        try {
            const response = await getCategories()
            setCategories(response.data)
        } catch (err) {
            setError('Failed to load categories')
        }
    }

    const handleCreate = async () => {
        if (!description || !amount || !date || !categoryId) {
            setError('Please fill in all fields')
            return
        }
        try {
            await createTransaction(userId, accountId, {
                type,
                description,
                amount: parseFloat(amount),
                date,
                category: { id: parseInt(categoryId) }
            })
            setType('EXPENSE')
            setDescription('')
            setAmount('')
            setDate('')
            setCategoryId('')
            setError('')
            fetchTransactions()
        } catch (err) {
            setError('Failed to create transaction')
        }
    }

    const handleDelete = async (transactionId) => {
        try {
            await deleteTransaction(userId, accountId, transactionId)
            fetchTransactions()
        } catch (err) {
            setError('Failed to delete transaction')
        }
    }

    const handleEditStart = (transaction) => {
        setEditingId(transaction.id)
        setEditData({
            type: transaction.type,
            description: transaction.description,
            amount: transaction.amount,
            date: transaction.date,
            categoryId: transaction.category?.id || ''
        })
    }

    const handleEditSave = async (transactionId) => {
        try {
            await updateTransaction(userId, accountId, transactionId, {
                type: editData.type,
                description: editData.description,
                amount: parseFloat(editData.amount),
                date: editData.date,
                category: { id: parseInt(editData.categoryId) }
            })
            setEditingId(null)
            setError('')
            fetchTransactions()
        } catch (err) {
            setError('Failed to update transaction')
        }
    }

    const inputStyle = {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc'
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button
                onClick={() => navigate(`/dashboard/${userId}`)}
                style={{ marginBottom: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}
            >
                ← Back to Dashboard
            </button>

            <h1>Transactions</h1>

            {/* Create transaction form */}
            <div style={{ background: '#f7f7f7', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                <h2>Add Transaction</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        style={inputStyle}
                    >
                        <option value="EXPENSE">Expense</option>
                        <option value="INCOME">Income</option>
                    </select>
                    <input
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        placeholder="Amount"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        style={{ ...inputStyle, width: '110px' }}
                    />
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={inputStyle}
                    />
                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        style={inputStyle}
                    >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                            // NOTE: Category.java getter is getName() → serializes as "name" in JSON
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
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
                        Add
                    </button>
                </div>
            </div>

            {/* Transactions list */}
            <h2>All Transactions</h2>
            {transactions.length === 0 && (
                <p style={{ color: '#666' }}>No transactions yet.</p>
            )}
            {transactions.map(transaction => (
                <div
                    key={transaction.id}
                    style={{
                        padding: '15px',
                        marginBottom: '10px',
                        background: 'white',
                        borderRadius: '8px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                    }}
                >
                    {editingId === transaction.id ? (
                        // --- Edit row ---
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                            <select
                                value={editData.type}
                                onChange={(e) => setEditData({ ...editData, type: e.target.value })}
                                style={{ ...inputStyle, padding: '6px' }}
                            >
                                <option value="EXPENSE">Expense</option>
                                <option value="INCOME">Income</option>
                            </select>
                            <input
                                value={editData.description}
                                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                                style={{ ...inputStyle, padding: '6px' }}
                            />
                            <input
                                type="number"
                                value={editData.amount}
                                onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
                                style={{ ...inputStyle, padding: '6px', width: '100px' }}
                            />
                            <input
                                type="date"
                                value={editData.date}
                                onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                                style={{ ...inputStyle, padding: '6px' }}
                            />
                            <select
                                value={editData.categoryId}
                                onChange={(e) => setEditData({ ...editData, categoryId: e.target.value })}
                                style={{ ...inputStyle, padding: '6px' }}
                            >
                                <option value="">Select Category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            <button
                                onClick={() => handleEditSave(transaction.id)}
                                style={{ padding: '6px 12px', background: '#1a1a2e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            >
                                Save
                            </button>
                            <button
                                onClick={() => setEditingId(null)}
                                style={{ padding: '6px 12px', background: '#718096', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            >
                                Cancel
                            </button>
                        </div>
                    ) : (
                        // --- Display row ---
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <span style={{
                                    display: 'inline-block',
                                    padding: '2px 8px',
                                    borderRadius: '4px',
                                    fontSize: '0.8em',
                                    fontWeight: 'bold',
                                    background: transaction.type === 'INCOME' ? '#c6f6d5' : '#fed7d7',
                                    color: transaction.type === 'INCOME' ? '#276749' : '#9b2c2c',
                                    marginRight: '10px'
                                }}>
                                    {transaction.type}
                                </span>
                                <strong>{transaction.description}</strong>
                                <span style={{ color: '#666', marginLeft: '10px', fontSize: '0.85em' }}>
                                    {transaction.category?.name}
                                </span>
                                <span style={{ color: '#999', marginLeft: '10px', fontSize: '0.85em' }}>
                                    {transaction.date}
                                </span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <span style={{
                                    fontWeight: 'bold',
                                    color: transaction.type === 'INCOME' ? '#38a169' : '#e53e3e',
                                    minWidth: '80px',
                                    textAlign: 'right'
                                }}>
                                    {transaction.type === 'INCOME' ? '+' : '-'}${transaction.amount.toFixed(2)}
                                </span>
                                <button
                                    onClick={() => handleEditStart(transaction)}
                                    style={{ padding: '6px 12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(transaction.id)}
                                    style={{ padding: '6px 12px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}

export default Transactions