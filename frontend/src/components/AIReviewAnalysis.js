import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AIReviewAnalysis.css';

const AIReviewAnalysis = ({ appId, totalReviews }) => {
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (totalReviews > 0) {
            fetchAnalysis();
        } else {
            setLoading(false);
        }
    }, [appId, totalReviews]);

    const fetchAnalysis = async () => {
        try {
            setLoading(true);
            const response = await axios.post(`/api/reviews/${appId}/ai-analysis`);
            setAnalysis(response.data.analysis);
            setError('');
        } catch (err) {
            console.error('Error fetching analysis:', err);
            setError('Could not analyze reviews');
        } finally {
            setLoading(false);
        }
    };

    if (!analysis || totalReviews === 0) {
        return null;
    }

    const getSentimentColor = (sentiment) => {
        if (sentiment === 'positive') return '#4CAF50';
        if (sentiment === 'negative') return '#F44336';
        return '#FF9800';
    };

    const getSentimentEmoji = (sentiment) => {
        if (sentiment === 'positive') return '😊';
        if (sentiment === 'negative') return '😞';
        return '😐';
    };

    return (
        <div className="ai-review-analysis">
            <div className="analysis-header">
                <span className="ai-badge">🤖 AI Analysis</span>
                <h3>Review Insights</h3>
            </div>

            {/* AI Summary */}
            <div className="ai-summary">
                <p className="summary-text">{analysis.aiSummary}</p>
            </div>

            {/* Statistics Grid */}
            <div className="analysis-grid">
                {/* Average Rating */}
                <div className="stat-card rating-card">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-content">
                        <p className="stat-label">Average Rating</p>
                        <p className="stat-value">{analysis.averageRating}</p>
                        <p className="stat-description">out of 5.0</p>
                    </div>
                </div>

                {/* Total Reviews */}
                <div className="stat-card review-count-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                        <p className="stat-label">Total Reviews</p>
                        <p className="stat-value">{analysis.totalReviews}</p>
                        <p className="stat-description">community feedback</p>
                    </div>
                </div>

                {/* Sentiment Breakdown */}
                <div className="stat-card sentiment-card">
                    <p className="stat-label">Sentiment Breakdown</p>
                    <div className="sentiment-bars">
                        {/* Positive */}
                        <div className="sentiment-item">
                            <div className="sentiment-header">
                                <span className="sentiment-label">
                                    😊 Positive
                                </span>
                                <span className="sentiment-percent">
                                    {analysis.sentiment.percentages.positive}%
                                </span>
                            </div>
                            <div className="sentiment-bar">
                                <div
                                    className="sentiment-fill positive"
                                    style={{
                                        width: `${analysis.sentiment.percentages.positive}%`
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Neutral */}
                        <div className="sentiment-item">
                            <div className="sentiment-header">
                                <span className="sentiment-label">
                                    😐 Neutral
                                </span>
                                <span className="sentiment-percent">
                                    {analysis.sentiment.percentages.neutral}%
                                </span>
                            </div>
                            <div className="sentiment-bar">
                                <div
                                    className="sentiment-fill neutral"
                                    style={{
                                        width: `${analysis.sentiment.percentages.neutral}%`
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Negative */}
                        <div className="sentiment-item">
                            <div className="sentiment-header">
                                <span className="sentiment-label">
                                    😞 Negative
                                </span>
                                <span className="sentiment-percent">
                                    {analysis.sentiment.percentages.negative}%
                                </span>
                            </div>
                            <div className="sentiment-bar">
                                <div
                                    className="sentiment-fill negative"
                                    style={{
                                        width: `${analysis.sentiment.percentages.negative}%`
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rating Distribution */}
            <div className="rating-distribution">
                <h4>Rating Distribution</h4>
                <div className="distribution-bars">
                    {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="distribution-item">
                            <div className="stars-label">
                                {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
                            </div>
                            <div className="distribution-bar">
                                <div
                                    className="distribution-fill"
                                    style={{
                                        width: `${(analysis.ratingDistribution[`${stars}-star`] / analysis.totalReviews) * 100}%`
                                    }}
                                ></div>
                            </div>
                            <span className="count">
                                {analysis.ratingDistribution[`${stars}-star`]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Phrases */}
            {analysis.topPhrases && analysis.topPhrases.length > 0 && (
                <div className="top-phrases">
                    <h4>Common Topics in Reviews</h4>
                    <div className="phrases-list">
                        {analysis.topPhrases.map((phrase, index) => (
                            <span key={index} className="phrase-tag">
                                #{phrase}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIReviewAnalysis;
