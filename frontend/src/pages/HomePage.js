import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AIRecommendations from '../components/AIRecommendations';
import './HomePage.css';

const HomePage = () => {
    const navigate = useNavigate();
    const [apps, setApps] = useState([]);
    const [category, setCategory] = useState('all');
    const [user, setUser] = useState(null);
    const [viewedAppIds, setViewedAppIds] = useState([]);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('user'));
        if (!userData) {
            navigate('/login');
            return;
        }
        setUser(userData);
        
        // Load viewed apps from localStorage
        const viewed = JSON.parse(localStorage.getItem('viewedApps')) || [];
        setViewedAppIds(viewed);
        
        fetchApps();
    }, [category]);

    const fetchApps = async () => {
        try {
            const response = await axios.get(`/api/apps?category=${category}`);
            setApps(response.data);
        } catch (error) {
            console.error('Error fetching apps:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('viewedApps');
        navigate('/login');
    };
    
    const handleAppClick = (appId) => {
        // Track viewed apps
        const viewed = JSON.parse(localStorage.getItem('viewedApps')) || [];
        if (!viewed.includes(appId)) {
            viewed.push(appId);
            localStorage.setItem('viewedApps', JSON.stringify(viewed));
            setViewedAppIds(viewed);
        }
        navigate(`/app/${appId}`);
    };

    return (
        <div className="home-page">
            <header>
                <div className="profile-section">
                    <img 
                        src={user?.profilePicture || '/default-profile.png'} 
                        alt="Profile" 
                        className="profile-pic"
                    />
                    <span>{user?.name}</span>
                </div>
                <nav>
                    <div className="categories">
                        <button 
                            className={category === 'all' ? 'active' : ''} 
                            onClick={() => setCategory('all')}
                        >
                            All
                        </button>
                        <button 
                            className={category === 'games' ? 'active' : ''} 
                            onClick={() => setCategory('games')}
                        >
                            Games
                        </button>
                        <button 
                            className={category === 'apps' ? 'active' : ''} 
                            onClick={() => setCategory('apps')}
                        >
                            Apps
                        </button>
                        <button 
                            className={category === 'books' ? 'active' : ''} 
                            onClick={() => setCategory('books')}
                        >
                            Books
                        </button>
                    </div>
                    <div className="home-actions">
                        <button className="submit-app-btn" onClick={() => navigate('/submit')}>
                            Submit Your App
                        </button>
                        <button className="logout-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </nav>
            </header>

            <main className="home-content">
                {/* AI Recommendations Section - Show only on 'all' category and if there are viewed apps */}
                {category === 'all' && viewedAppIds.length > 0 && (
                    <AIRecommendations 
                        viewedAppIds={viewedAppIds} 
                        userCategory={category === 'all' ? null : category}
                    />
                )}

                {/* Popular Apps Section */}
                {category === 'all' && (
                    <div className="section-header">
                        <h2>📱 Popular Apps</h2>
                    </div>
                )}

                <div className="apps-grid">
                    {apps.map((app) => (
                        <div 
                            key={app._id} 
                            className="app-card"
                            onClick={() => handleAppClick(app._id)}
                        >
                            <img src={app.icon} alt={app.name} />
                            <h3>{app.name}</h3>
                            <p>{app.developer}</p>
                            <div className="rating">
                                <span>★</span>
                                <span>{app.rating}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default HomePage;
