import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav style={{
            backgroundColor: '#1a1a2e',
            padding: '15px 30px',
            display: 'flex',
            gap: '20px',
            alignItems: 'center'
        }}>
            <span style={{ color: 'white', fontWeight: 'bold', marginRight: '20px' }}>
                Finance Tracker Website
            </span>
            <Link to="/users" style={{ color: '#a0aec0', textDecoration: 'none' }}>Users</Link>
        </nav>
    )
}

export default Navbar