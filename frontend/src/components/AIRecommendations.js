import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AIRecommendations.css';

const AIRecommendations = ({ viewedAppIds = [], userCategory = null }) => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isVisible, setIsVisible] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRecommendations();
    }, [viewedAppIds, userCategory]);

    const fetchRecommendations = async () => {
        try {
            setLoading(true);
            const response = await axios.post('/api/apps/recommendations/get', {
                viewedAppIds: viewedAppIds,
                preferredCategories: userCategory ? [userCategory] : []
            });

            setRecommendations(response.data.recommendations || []);
            setError('');
        } catch (err) {
            console.error('Error fetching recommendations:', err);
            setError('Could not load recommendations');
        } finally {
            setLoading(false);
        }
    };

    const moveUp = (index) => {
        if (index === 0) return;
        setRecommendations((current) => {
            const next = [...current];
            const temp = next[index - 1];
            next[index - 1] = next[index];
            next[index] = temp;
            return next;
        });
    };

    if (loading) {
        return (
            <div className="ai-recommendations">
                <div className="ai-header">
                    <span className="ai-badge">🤖 AI Powered</span>
                    <h2>Recommended For You</h2>
                </div>
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Analyzing your preferences...</p>
                </div>
            </div>
        );
    }

    if (error || recommendations.length === 0) {
        return null;
    }

    return (
        <div className="ai-recommendations">
            <div className="ai-header">
                <span className="ai-badge">AI Powered</span>
                <h2>Recommended For You</h2>
                <p className="ai-subtitle">Based on your browsing history and preferences</p>
                <button
                    type="button"
                    className="toggle-hide-btn"
                    onClick={() => setIsVisible((prev) => !prev)}
                >
                    {isVisible ? 'Hide Apps' : 'Show Apps'}
                </button>
            </div>

            {!isVisible ? (
                <div className="hidden-message">
                    Apps are hidden. Click "Show Apps" to reveal recommendations again.
                </div>
            ) : (
                <div className="recommendations-grid">
                    {recommendations.map((app, index) => (
                        <div
                            key={app._id}
                            className="recommendation-card"
                            onClick={() => navigate(`/app/${app._id}`)}
                        >
                            <div className="rec-card-header">
                                <img src={app.icon} alt={app.name} className="rec-app-icon" />
                                <span className="category-badge">{app.category}</span>
                                <button
                                    type="button"
                                    className="move-up-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        moveUp(index);
                                    }}
                                    disabled={index === 0}
                                    title={index === 0 ? 'Already top recommendation' : 'Move up'}
                                >
                                    ↑
                                </button>
                            </div>

                            <div className="rec-card-content">
                                <h3>{app.name}</h3>
                                <p className="developer">{app.developer}</p>
                                <p className="description">{app.description}</p>

                                <div className="rating-section">
                                    <span className="rating">★ {app.rating}</span>
                                    <button
                                        type="button"
                                        className="view-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/app/${app._id}`);
                                        }}
                                    >
                                        View App →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AIRecommendations;
