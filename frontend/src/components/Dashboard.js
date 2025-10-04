import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Button, List, ListItem, TextField, Box, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const Dashboard = () => {
    const { user, logout, isStaff } = useAuth();
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState({ title: '', content: '' });
    const [editingPost, setEditingPost] = useState(null);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/posts/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setPosts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const addPost = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/posts/', newPost, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setNewPost({ title: '', content: '' });
            fetchPosts();
        } catch (err) {
            console.error(err);
        }
    };

    const updatePost = async (post) => {
        try {
            await axios.put(`http://localhost:8000/api/posts/${post.id}/`, post, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setEditingPost(null);
            fetchPosts();
        } catch (err) {
            console.error(err);
        }
    };

    const deletePost = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/api/posts/${id}/`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchPosts();
        } catch (err) {
            console.error(err);
        }
    };

    if (!user) return <p>Loading or not authenticated...</p>;

    return (
        <Box sx={{ p: 3 }}>
            <Button onClick={() => logout(navigate)} variant="outlined" sx={{ mb: 2 }}>Выйти</Button>
            <h2>Вы авторизовались как {user?.username} {isStaff ? '(Admin)' : ''}</h2>
            <form onSubmit={addPost}>
                <TextField fullWidth label="Заголовок" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} />
                <TextField fullWidth multiline label="Текст" value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} sx={{ mt: 2 }} />
                <Button type="submit" variant="contained" sx={{ mt: 2 }}>Опубликовать</Button>
            </form>
            <List sx={{ mt: 3 }}>
                {posts.map(post => (
                    <ListItem key={post.id}>
                        {editingPost?.id === post.id ? (
                            <Box>
                                <TextField value={editingPost.title} onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })} />
                                <TextField multiline value={editingPost.content} onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })} sx={{ mt: 2 }} />
                                <Button onClick={() => updatePost(editingPost)} sx={{ mt: 2 }}>Save</Button>
                                <Button onClick={() => setEditingPost(null)} sx={{ mt: 2 }}>Cancel</Button>
                            </Box>
                        ) : (
                            <>
                                <Box>
                                    <h3>{post.title}</h3>
                                    <p>{post.content}</p>
                                    <p>Опубликовал: {post.author}</p>
                                </Box>
                                {(user?.username === post.author || isStaff) && (
                                    <>
                                        <IconButton onClick={() => setEditingPost(post)}><EditIcon /></IconButton>
                                        <IconButton onClick={() => deletePost(post.id)}><DeleteIcon /></IconButton>
                                    </>
                                )}
                            </>
                        )}
                    </ListItem>
                ))}
            </List>
        </Box>
    );
};

export default Dashboard;