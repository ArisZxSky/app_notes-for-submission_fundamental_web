import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useInput from '../hooks/useInput';

function LoginPage() {
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [error, setError] = useState('');
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const result = await login(email, password);

        if (result.success) {
            navigate('/notes');
        } else {
            setError(result.error || 'Login failed');
        }
    };

    return (
        <div className='login-page'>
            <h1>Aplikasi Catatan</h1>
            <p>Gass langsung login buat pake aplikasi ini.</p>

            {error && <div className='error-message'>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' value={email} onChange={onEmailChange} required />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" id='password' value={password} onChange={onPasswordChange} required />
                </div>
                <button type='submit' disabled={loading}>
                    { loading ? 'Loading...' : 'Login'}
                </button>
            </form>

            <p>
                Belum punya akun? <Link to='/register'>Daftar disini</Link>
            </p>
        </div>
    );

}

export default LoginPage;