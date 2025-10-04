import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { TextField, Button, Box } from '@mui/material';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/auth/register/', {
                username,
                email,
                password
            });
            await login(username, password, navigate);
        } catch (err) {
            console.error('Registration failed:', err);
        }
    };

    return (
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5 }}>
            <form onSubmit={handleSubmit}>
                <TextField fullWidth label="Логин" value={username} onChange={(e) => setUsername(e.target.value)} />
                <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mt: 2 }} />
                <TextField fullWidth label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mt: 2 }} />
                <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>Зарегестрироваться</Button>
            </form>
            <Button onClick={() => navigate('/')} fullWidth sx={{ mt: 1 }}>Авторизация</Button>
        </Box>
    );
};

export default Register;