import { useState, useEffect } from 'react';
import { saveToken, getToken, removeToken } from '../utils/storage';

const API_URL = 'https://notes-api.dicoding.dev/v1';

function useAuth() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = getToken();
        if (token) {
            fetchUserData(token);
        } else {
            setLoading(false);
        }
    }, []);

    const fetchUserData = async (token) => {
        try {
            const response = await fetch(`${API_URL}/users/me`, {
                headers: {
                    'Authorization' : `Bearer ${token}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data.data);
                setIsAuthenticated(true);
            } else {
                removeToken();
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch (`${API_URL}/login`, {
                method: 'POST',
                headers : {
                    'Content-Type' : 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                saveToken(data.data.accessToken);
                await fetchUserData(data.data.accessToken);
                return { success: true };
            } else {
                setError(data.message || 'Login failed');
                return { success: false, error: data.message };
            }
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    const register = async (name, email, password) => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                return { success: true };
            } else {
                setError(data.message || 'Registration failed');
                return { success: false, error: data.message };
            }
        } catch (err) {
            setError(data.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        removeToken();
        setIsAuthenticated(false);
        setUser(null);
    };

    return {
        isAuthenticated,
        user,
        loading,
        error,
        login,
        register,
        logout,
    };
}

export default useAuth;