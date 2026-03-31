import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import useAuth from "../hooks/useAuth";
import useInput from "../hooks/useInput";

function RegisterPage() {
    const [name, onNameChange] = useInput('');
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [confirmPassword, onConfirmPasswordChange] = useInput('');
    const [passwordError, setPasswordError] = useState('');
    const [error, setError] = useState('');
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setPasswordError('');

        if (password !== confirmPassword) {
            setPasswordError('Password dan confirm password tidak cocok');
            return;
        }

        const result = await register(name, email, password);

        if (result.success) {
            navigate('/login');
        } else {
            setError(result.error || 'Registrasi gagal');
        }
    };

    return (
        <div className="register-page">
            <h1>Aplikasi Catatan</h1>
            <p>isi form untuk mendaftar akun.</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" value={name} onChange={onNameChange} required />
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" value={email} onChange={onEmailChange} required />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" value={password} onChange={onPasswordChange} required />
                </div>
                <div>
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input type="password" id="confirmPassword" value={confirmPassword} onChange={onConfirmPasswordChange} required />
                </div>
                {passwordError && <div className="error-message">{passwordError}</div>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Loading...': 'Register'}
                </button>
            </form>

            <p>Sudah punya akun? <Link to='/login'>Login disini</Link></p>
        </div>
    );
}

export default RegisterPage;