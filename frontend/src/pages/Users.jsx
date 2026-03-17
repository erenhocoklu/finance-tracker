import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUsers, createUser, deleteUser } from '../api/api'

function Users() {
    const [users, setUsers] = useState([])
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    // fetch all users when page loads
    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const response = await getUsers()
            setUsers(response.data)
        } catch (err) {
            setError('Failed to load users')
        }
    }

    const handleCreate = async () => {
        if (!username || !email) {
            setError('Please fill in all fields')
            return
        }
        try {
            await createUser({ username, email })
            setUsername('')
            setEmail('')
            setError('')
            fetchUsers() // refresh the list
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create user')
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteUser(id)
            fetchUsers()
        } catch (err) {
            setError('Failed to delete user')
        }
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1>Users</h1>

            {/* Create user form */}
            <div style={{ 
                background: '#f7f7f7', 
                padding: '20px', 
                borderRadius: '8px',
                marginBottom: '30px'
            }}>
                <h2>Create User</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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

            {/* Users list */}
            <h2>All Users</h2>
            {users.map(user => (
                <div key={user.id} style={{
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
                        <strong>{user.username}</strong>
                        <span style={{ color: '#666', marginLeft: '10px' }}>{user.email}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => navigate(`/dashboard/${user.id}`)}
                            style={{
                                padding: '6px 12px',
                                background: '#4CAF50',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Dashboard
                        </button>
                        <button
                            onClick={() => handleDelete(user.id)}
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

export default Users