import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TextField, Button, Box } from '@mui/material';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (await login(username, password, navigate)) {
        }
    };

    return (
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5 }}>
            <form onSubmit={handleSubmit}>
                <TextField fullWidth label="Логин" value={username} onChange={(e) => setUsername(e.target.value)} />
                <TextField fullWidth label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mt: 2 }} />
                <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>Войти</Button>
            </form>
            <Button component={Link} to="/register" fullWidth sx={{ mt: 1 }}>Регистрация</Button>
        </Box>
    );
};

export default Login;