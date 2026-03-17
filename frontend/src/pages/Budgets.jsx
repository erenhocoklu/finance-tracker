import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
    getBudgetsByUser,
    createBudget,
    updateBudget,
    deleteBudget,
    getBudgetStatus
} from '../api/api'

function Budgets() {
    const { userId } = useParams()
    const navigate = useNavigate()

    const [budgets, setBudgets] = useState([])
    const [error, setError] = useState('')

    // Create form state
    const [month, setMonth] = useState('')
    const [limitAmount, setLimitAmount] = useState('')

    // Status map: { [month]: statusString }
    const [statuses, setStatuses] = useState({})

    // Edit state
    const [editingId, setEditingId] = useState(null)
    const [editData, setEditData] = useState({})

    useEffect(() => {
        fetchBudgets()
    }, [])

    const fetchBudgets = async () => {
        try {
            const response = await getBudgetsByUser(userId)
            const fetchedBudgets = response.data
            setBudgets(fetchedBudgets)
            // Fetch live status for each budget month
            fetchedBudgets.forEach(budget => fetchStatus(budget.month))
        } catch (err) {
            setError('Failed to load budgets')
        }
    }

    const fetchStatus = async (budgetMonth) => {
        try {
            const response = await getBudgetStatus(userId, budgetMonth)
            setStatuses(prev => ({ ...prev, [budgetMonth]: response.data }))
        } catch (err) {
            // Status may be unavailable if no transactions exist yet
        }
    }

    const handleCreate = async () => {
        if (!month || !limitAmount) {
            setError('Please fill in all fields')
            return
        }
        try {
            await createBudget(userId, {
                month,
                limitAmount: parseFloat(limitAmount)
            })
            setMonth('')
            setLimitAmount('')
            setError('')
            fetchBudgets()
        } catch (err) {
            setError('Failed to create budget')
        }
    }

    const handleDelete = async (budgetId) => {
        try {
            await deleteBudget(userId, budgetId)
            fetchBudgets()
        } catch (err) {
            setError('Failed to delete budget')
        }
    }

    const handleEditStart = (budget) => {
        setEditingId(budget.id)
        setEditData({ month: budget.month, limitAmount: budget.limitAmount })
    }

    const handleEditSave = async (budgetId) => {
        try {
            await updateBudget(userId, budgetId, {
                month: editData.month,
                limitAmount: parseFloat(editData.limitAmount)
            })
            setEditingId(null)
            setError('')
            fetchBudgets()
        } catch (err) {
            setError('Failed to update budget')
        }
    }

    const inputStyle = {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc'
    }

    const isOverBudget = (statusStr) => statusStr && statusStr.startsWith('OVER')

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button
                onClick={() => navigate(`/dashboard/${userId}`)}
                style={{ marginBottom: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}
            >
                ← Back to Dashboard
            </button>

            <h1>Budgets</h1>

            {/* Create budget form */}
            <div style={{ background: '#f7f7f7', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                <h2>Create Budget</h2>
                <p style={{ color: '#666', fontSize: '0.85em', marginTop: '0' }}>
                    Month format must match your transaction dates (e.g. <strong>2024-01</strong>)
                </p>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input
                        placeholder="Month (e.g. 2024-01)"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        placeholder="Monthly Limit ($)"
                        type="number"
                        value={limitAmount}
                        onChange={(e) => setLimitAmount(e.target.value)}
                        style={{ ...inputStyle, width: '160px' }}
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

            {/* Budgets list */}
            <h2>All Budgets</h2>
            {budgets.length === 0 && (
                <p style={{ color: '#666' }}>No budgets yet.</p>
            )}
            {budgets.map(budget => (
                <div
                    key={budget.id}
                    style={{
                        padding: '15px',
                        marginBottom: '10px',
                        background: 'white',
                        borderRadius: '8px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        borderLeft: statuses[budget.month]
                            ? `4px solid ${isOverBudget(statuses[budget.month]) ? '#e53e3e' : '#38a169'}`
                            : '4px solid #e2e8f0'
                    }}
                >
                    {editingId === budget.id ? (
                        // --- Edit row ---
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                            <input
                                value={editData.month}
                                onChange={(e) => setEditData({ ...editData, month: e.target.value })}
                                style={{ ...inputStyle, padding: '6px' }}
                            />
                            <input
                                type="number"
                                value={editData.limitAmount}
                                onChange={(e) => setEditData({ ...editData, limitAmount: e.target.value })}
                                style={{ ...inputStyle, padding: '6px', width: '130px' }}
                            />
                            <button
                                onClick={() => handleEditSave(budget.id)}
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
                                <strong style={{ fontSize: '1.05em' }}>{budget.month}</strong>
                                <span style={{ marginLeft: '15px', color: '#3182ce', fontWeight: 'bold' }}>
                                    Limit: ${budget.limitAmount.toFixed(2)}
                                </span>
                                {statuses[budget.month] && (
                                    <span style={{
                                        marginLeft: '15px',
                                        fontSize: '0.9em',
                                        fontWeight: 'bold',
                                        color: isOverBudget(statuses[budget.month]) ? '#e53e3e' : '#38a169'
                                    }}>
                                        {isOverBudget(statuses[budget.month]) ? '⚠️' : '✅'} {statuses[budget.month]}
                                    </span>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button
                                    onClick={() => handleEditStart(budget)}
                                    style={{ padding: '6px 12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(budget.id)}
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

export default Budgets