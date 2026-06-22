const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// Get all reviews for an app
router.get('/:appId', async (req, res) => {
    try {
        const reviews = await Review.find({ appId: req.params.appId })
            .sort({ createdAt: -1 });
        
        console.log('Fetched reviews:', reviews); // Debug log
        res.json(reviews);
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({ message: 'Error fetching reviews', error: error.message });
    }
});

// Create a review
router.post('/:appId', async (req, res) => {
    try {
        const { content, rating, userId, userName } = req.body;
        
        console.log('Creating review with data:', { // Debug log
            content,
            rating,
            userId,
            userName,
            appId: req.params.appId
        });

        const review = await Review.create({
            content,
            rating,
            userId,
            userName,
            appId: req.params.appId
        });

        console.log('Created review:', review); // Debug log
        res.status(201).json(review);
    } catch (error) {
        console.error('Error creating review:', error);
        res.status(500).json({ message: 'Error creating review', error: error.message });
    }
});

// Update a review
router.put('/:id', async (req, res) => {
    try {
        const { content, rating, userId } = req.body;
        
        console.log('Updating review:', req.params.id, { content, rating }); // Debug log
        
        const review = await Review.findById(req.params.id);
        
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }
        
        if (review.userId !== userId) {
            return res.status(403).json({ message: 'Not authorized to edit this review' });
        }
        
        const updatedReview = await Review.findByIdAndUpdate(
            req.params.id,
            { content, rating },
            { new: true }
        );

        console.log('Updated review:', updatedReview); // Debug log
        res.json(updatedReview);
    } catch (error) {
        console.error('Error updating review:', error);
        res.status(500).json({ message: 'Error updating review', error: error.message });
    }
});

// Delete a review
router.delete('/:id', async (req, res) => {
    try {
        console.log('Deleting review:', req.params.id); // Debug log
        
        const review = await Review.findById(req.params.id);
        
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }
        
        if (review.userId !== req.query.userId) {
            return res.status(403).json({ message: 'Not authorized to delete this review' });
        }
        
        await Review.findByIdAndDelete(req.params.id);
        console.log('Review deleted successfully'); // Debug log
        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        console.error('Error deleting review:', error);
        res.status(500).json({ message: 'Error deleting review', error: error.message });
    }
});

// AI Review Analysis
router.post('/:appId/ai-analysis', async (req, res) => {
    try {
        const appId = req.params.appId;
        
        // Get all reviews for the app
        const reviews = await Review.find({ appId })
            .sort({ createdAt: -1 });

        if (reviews.length === 0) {
            return res.json({
                success: true,
                message: 'No reviews available for analysis',
                analysis: null
            });
        }

        // Sentiment analysis function
        const analyzeSentiment = (text) => {
            const positiveWords = ['great', 'excellent', 'amazing', 'love', 'awesome', 'good', 'perfect', 'fantastic', 'wonderful', 'best', 'best'];
            const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'horrible', 'worst', 'poor', 'useless', 'broken', 'crash', 'bug', 'problem'];
            
            const lowerText = text.toLowerCase();
            let score = 0;
            
            positiveWords.forEach(word => {
                if (lowerText.includes(word)) score += 2;
            });
            
            negativeWords.forEach(word => {
                if (lowerText.includes(word)) score -= 3;
            });
            
            if (score > 2) return 'positive';
            if (score < -2) return 'negative';
            return 'neutral';
        };

        // Analyze each review
        const sentimentCounts = { positive: 0, negative: 0, neutral: 0 };
        const keyPhrases = {};
        let totalRating = 0;

        reviews.forEach(review => {
            const sentiment = analyzeSentiment(review.content);
            sentimentCounts[sentiment]++;
            totalRating += review.rating;

            // Extract key phrases (words that appear frequently)
            const words = review.content.toLowerCase().split(/\s+/);
            words.forEach(word => {
                if (word.length > 4) {
                    keyPhrases[word] = (keyPhrases[word] || 0) + 1;
                }
            });
        });

        // Get top key phrases
        const topPhrases = Object.entries(keyPhrases)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([phrase, count]) => phrase);

        // Calculate statistics
        const avgRating = (totalRating / reviews.length).toFixed(1);
        const sentimentPercentages = {
            positive: ((sentimentCounts.positive / reviews.length) * 100).toFixed(1),
            negative: ((sentimentCounts.negative / reviews.length) * 100).toFixed(1),
            neutral: ((sentimentCounts.neutral / reviews.length) * 100).toFixed(1)
        };

        // Generate AI summary
        let summary = '';
        if (sentimentCounts.positive > sentimentCounts.negative) {
            summary = `Users love this app! With an average rating of ${avgRating}/5 stars and ${sentimentPercentages.positive}% positive reviews, most users have a great experience.`;
        } else if (sentimentCounts.negative > sentimentCounts.positive) {
            summary = `This app needs improvement. ${sentimentPercentages.negative}% of reviews are negative, suggesting users encounter issues that need to be addressed.`;
        } else {
            summary = `Mixed feedback on this app. Users have varying experiences, with ${sentimentPercentages.positive}% positive, ${sentimentPercentages.negative}% negative, and ${sentimentPercentages.neutral}% neutral reviews.`;
        }

        res.json({
            success: true,
            analysis: {
                totalReviews: reviews.length,
                averageRating: avgRating,
                sentiment: {
                    counts: sentimentCounts,
                    percentages: sentimentPercentages
                },
                topPhrases,
                aiSummary: summary,
                ratingDistribution: {
                    '5-star': reviews.filter(r => r.rating === 5).length,
                    '4-star': reviews.filter(r => r.rating === 4).length,
                    '3-star': reviews.filter(r => r.rating === 3).length,
                    '2-star': reviews.filter(r => r.rating === 2).length,
                    '1-star': reviews.filter(r => r.rating === 1).length
                }
            }
        });
    } catch (error) {
        console.error('Error analyzing reviews:', error);
        res.status(500).json({
            success: false,
            message: 'Error analyzing reviews',
            error: error.message
        });
    }
});

module.exports = router;
