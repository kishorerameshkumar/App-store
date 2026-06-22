import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './DeveloperSubmit.css';

const DeveloperSubmit = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        developer: '',
        category: 'games',
        description: '',
        icon: '/logo.webp',
        rating: 4.5,
        gameType: 'html5',
        gameUrl: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('user'));
        if (!userData) {
            navigate('/login');
            return;
        }
        setUser(userData);
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!formData.name || !formData.developer || !formData.description || !formData.category) {
            setError('Please complete all required fields.');
            return;
        }

        try {
            await axios.post('/api/apps', {
                ...formData,
                rating: Number(formData.rating)
            });
            setMessage('Your app has been submitted successfully!');
            setFormData({
                name: '',
                developer: '',
                category: 'games',
                description: '',
                icon: '/logo.webp',
                rating: 4.5,
                gameType: 'html5',
                gameUrl: ''
            });
        } catch (err) {
            console.error('Error submitting app:', err);
            setError('Failed to submit your app. Please try again later.');
        }
    };

    return (
        <div className="developer-submit-page">
            <header>
                <button className="back-btn" onClick={() => navigate('/home')}>
                    ← Back
                </button>
            </header>
            <main>
                <div className="submit-card">
                    <h1>Submit Your App or Game</h1>
                    <p>Share your creation with users on the App Store Clone.</p>
                    {message && <div className="success-message">{message}</div>}
                    {error && <div className="error-message">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <label>
                            App Name
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Developer Name
                            <input
                                type="text"
                                name="developer"
                                value={formData.developer}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Category
                            <select name="category" value={formData.category} onChange={handleChange}>
                                <option value="games">Games</option>
                                <option value="apps">Apps</option>
                                <option value="books">Books</option>
                            </select>
                        </label>

                        <label>
                            Description
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Icon URL
                            <input
                                type="text"
                                name="icon"
                                value={formData.icon}
                                onChange={handleChange}
                            />
                        </label>

                        <label>
                            Initial Rating
                            <input
                                type="number"
                                name="rating"
                                min="1"
                                max="5"
                                step="0.1"
                                value={formData.rating}
                                onChange={handleChange}
                            />
                        </label>

                        <label>
                            Game Type
                            <select name="gameType" value={formData.gameType} onChange={handleChange}>
                                <option value="html5">HTML5 Game</option>
                                <option value="none">No Game URL</option>
                            </select>
                        </label>

                        {formData.gameType === 'html5' && (
                            <label>
                                Game URL
                                <input
                                    type="text"
                                    name="gameUrl"
                                    value={formData.gameUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com/your-game"
                                />
                            </label>
                        )}

                        <button className="submit-btn" type="submit">Submit App</button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default DeveloperSubmit;
