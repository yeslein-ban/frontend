import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Login =({ onSwitchToRegister }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error , setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const { themeColors } = useTheme();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(formData);
        } catch (err) {
            setError(err.toString());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            backgroundColor: themeColors.surface,
            padding: '2.5rem',
            border: `2px solid ${themeColors.primary}`,
            borderRadius: '15px',
            maxWidth: '400px',
            margin: '2rem auto',
            boxShadow: `0 10px 30px ${themeColors.neon}20`
            }}>
            <h2 style={{
                color: themeColors.accent,
                marginBottom: '1.5rem',
                textAlign: 'center',
                fontSize: '1.8rem'
                }}>
                    Iniciar Sesión
            </h2>

            {error && (
                <div style={{
                    backgroundColor: themeColors.error,
                    color: themeColors.text,
                    padding: '0.75rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    textAlign: 'center',
                    border: `1px solid ${themeColors.error}`
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        color: themeColors.text,
                        fontWeight: '500'
                    }}>
                        Email:
                    </label>
                    <input
                        type="email"
                        name="email"
                        placeholder='tu@email.com'
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            background: themeColors.background,
                            border: `1px solid ${themeColors.primary}`,
                            borderRadius: '8px',
                            color: themeColors.text,
                            fontSize: '1rem',
                            transition: 'all 0.3s ease'
                        }}
                        />
                </div>

                <div style = {{
                    marginBottom: '2rem'
                }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        color: themeColors.text,
                        fontWeight: '500'
                    }}>
                        Contraseña
                    </label>
                    <input
                        type="password"
                        name="password"
                        placeholder="tu contraseña"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            background: themeColors.background,
                            border: `1px solid ${themeColors.primary}`,
                            borderRadius: '8px',
                            color: themeColors.text,
                            fontSize: '1rem',
                            transition: 'all 0.3s ease'
                        }}/>
                </div>

                <button
                type="submit"
                disabled={loading}
                style={{
                    width: '100%',
                            padding: '0.75rem',
                            background: themeColors.background,
                            border: `1px solid ${themeColors.primary}`,
                            borderRadius: '8px',
                            color: themeColors.text,
                            fontSize: '1rem',
                            transition: 'all 0.3s ease',
                            opacity: loading ? 0.7 : 1
                }}
                >
                {loading ? ' Iniciando sesión...' : 'Ingresar'}
                </button>
                </form>

                <p style={{
                    textAlign: 'center',
                    marginTop: '1.5rem',
                    color: themeColors.text
                }}>
                    ¿No tienes una cuenta?{' '}
                    <button
                    onClick={onSwitchToRegister}
                    disabled={loading}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: themeColors.accent,
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}>
                        Regístrate aquí
                    </button>
                </p>
            </div>
    );
};

export default Login;