const express = require('express');
const router = express.Router();

// Sample apps data (in a real app, this would come from MongoDB)
const sampleApps = [
    // ===== GAMES =====
    // HTML5 Games
    {
        _id: '1',
        name: 'Flappy Bird',
        developer: 'HTML5 Games Studio',
        category: 'games',
        rating: 4.6,
        icon: '/logo.webp',
        description: 'Classic HTML5 bird game. Tap to fly and avoid pipes!',
        gameType: 'html5',
        gameUrl: 'data:text/html,%3C!DOCTYPE html%3E%3Chtml%3E%3Chead%3E%3Ctitle%3EFlappy Bird%3C/title%3E%3Cstyle%3Ecanvas%7Bdisplay:block;margin:0 auto;background:%23033%7D%3C/style%3E%3C/head%3E%3Cbody%3E%3Ccanvas id=%22canvas%22 width=%22400%22 height=%22600%22%3E%3C/canvas%3E%3Cscript%3Econst canvas=document.getElementById(%22canvas%22),ctx=canvas.getContext(%222d%22);let bird={x:50,y:250,width:20,height:20,gravity:.4,velocity:0},pipes=[],score=0,gameRunning=!0;function createPipe(){const t=Math.random()*200+50;pipes.push({x:canvas.width,width:50,gapY:t,gapHeight:100})}function drawBird(){ctx.fillStyle=%22%23FFD700%22,ctx.fillRect(bird.x,bird.y,bird.width,bird.height)}function drawPipes(){ctx.fillStyle=%22%2334A048%22,pipes.forEach(t%3D%3E{ctx.fillRect(t.x,0,t.width,t.gapY),ctx.fillRect(t.x,t.gapY+t.gapHeight,t.width,canvas.height-t.gapY-t.gapHeight)})}function update(){bird.velocity+=bird.gravity,bird.y+=bird.velocity,bird.y+bird.height%3Ecanvas.height||bird.y%3C0?(gameRunning=!1,alert(%22Game Over! Score: %22+score)):pipes.forEach(t%3D%3E{t.x-=5,t.x+t.width%3Cbird.x||t.x%3Ebird.x+bird.width?t.x+t.width===Math.floor(bird.x)%26%26score++:(gameRunning=!1,alert(%22Game Over! Score: %22+score))})}function draw(){ctx.fillStyle=%22%23033%22,ctx.fillRect(0,0,canvas.width,canvas.height),drawBird(),drawPipes(),ctx.fillStyle=%22%23FFF%22,ctx.font=%2224px Arial%22,ctx.fillText(%22Score: %22+score,10,30),gameRunning%26%26(update(),pipes.length%25100===0%26%26createPipe(),requestAnimationFrame(draw))}document.addEventListener(%22keydown%22,t%3D%3E{%22ArrowUp%22===t.key%26%26(bird.velocity=-8)}),document.addEventListener(%22click%22,()%3D%3E{bird.velocity=-8}),createPipe(),draw()%3C/script%3E%3C/body%3E%3C/html%3E'
    },
    {
        _id: '2',
        name: 'Snake Game',
        developer: 'Retro Games Co',
        category: 'games',
        rating: 4.4,
        icon: '/logo.webp',
        description: 'Classic HTML5 snake game. Grow your snake without hitting walls!',
        gameType: 'html5',
        gameUrl: 'data:text/html,%3C!DOCTYPE html%3E%3Chtml%3E%3Chead%3E%3Ctitle%3ESnake Game%3C/title%3E%3Cstyle%3Ecanvas%7Bdisplay:block;margin:0 auto;background:%23111%7D%3C/style%3E%3C/head%3E%3Cbody%3E%3Ccanvas id=%22canvas%22 width=%22400%22 height=%22400%22%3E%3C/canvas%3E%3Cscript%3Econst canvas=document.getElementById(%22canvas%22),ctx=canvas.getContext(%222d%22),gridSize=20;let snake=[{x:200,y:200}],food={x:300,y:300},dx=gridSize,dy=0,score=0;function drawSnake(){ctx.fillStyle=%22%2300FF00%22,snake.forEach(e%3D%3E{ctx.fillRect(e.x,e.y,gridSize-2,gridSize-2)})}function drawFood(){ctx.fillStyle=%22%23FF0000%22,ctx.fillRect(food.x,food.y,gridSize-2,gridSize-2)}function update(){const e=snake[0];let n={x:e.x+dx,y:e.y+dy};if(n.x%3C0||n.x%3Ecanvas.width||n.y%3C0||n.y%3Ecanvas.height)return alert(%22Game Over! Score: %22+score),void location.reload();snake.some(e%3D%3En.x===e.x%26%26n.y===e.y)%26%26(alert(%22Game Over! Score: %22+score),location.reload()),snake.unshift(n),n.x===food.x%26%26n.y===food.y?(score+=10,food={x:Math.floor(Math.random()*canvas.width/gridSize)*gridSize,y:Math.floor(Math.random()*canvas.height/gridSize)*gridSize}):snake.pop()}function draw(){ctx.fillStyle=%22%23111%22,ctx.fillRect(0,0,canvas.width,canvas.height),drawSnake(),drawFood(),ctx.fillStyle=%22%23FFF%22,ctx.font=%2220px Arial%22,ctx.fillText(%22Score: %22+score,10,25),setTimeout(()%3D%3E{update(),draw()},100)}document.addEventListener(%22keydown%22,e%3D%3E{%22ArrowUp%22===e.key%26%26dy===0%26%26(dx=0,dy=-gridSize),%22ArrowDown%22===e.key%26%26dy===0%26%26(dx=0,dy=gridSize),%22ArrowLeft%22===e.key%26%26dx===0%26%26(dx=-gridSize,dy=0),%22ArrowRight%22===e.key%26%26dx===0%26%26(dx=gridSize,dy=0)}),draw()%3C/script%3E%3C/body%3E%3C/html%3E'
    },
    {
        _id: '3',
        name: '2048',
        developer: 'Puzzle Masters',
        category: 'games',
        rating: 4.5,
        icon: '/logo.webp',
        description: 'Swipe to move tiles and reach 2048! Addictive puzzle game.',
        gameType: 'html5',
        gameUrl: 'https://gabrielecirulli.github.io/2048/'
    },
    {
        _id: '4',
        name: 'Chrome Dino',
        developer: 'Arcade Games Ltd',
        category: 'games',
        rating: 4.3,
        icon: '/logo.webp',
        description: 'Run, jump, and dodge obstacles in Chrome\'s offline game!',
        gameType: 'html5',
        gameUrl: 'https://chromedino.com/'
    },
    {
        _id: '5',
        name: 'Tetris',
        developer: 'Block Builders',
        category: 'games',
        rating: 4.8,
        icon: '/logo.webp',
        description: 'The timeless HTML5 Tetris game. Stack blocks to complete lines!',
        gameType: 'html5',
        gameUrl: 'https://jstris.jezevec10.com/'
    },
    {
        _id: '6',
        name: 'Pac-Man',
        developer: 'Classic Games Inc',
        category: 'games',
        rating: 4.7,
        icon: '/logo.webp',
        description: 'The legendary HTML5 Pac-Man game. Collect dots and avoid ghosts!',
        gameType: 'html5',
        gameUrl: 'https://pacman.raicuparta.com/'
    },
    {
        _id: '7',
        name: 'Tic Tac Toe',
        developer: 'Mind Games',
        category: 'games',
        rating: 4.2,
        icon: '/logo.webp',
        description: 'Play Tic Tac Toe against AI in this HTML5 strategy game!',
        gameType: 'html5',
        gameUrl: 'data:text/html,%3C!DOCTYPE html%3E%3Chtml%3E%3Chead%3E%3Ctitle%3ETic Tac Toe%3C/title%3E%3Cstyle%3Ebody%7Bdisplay:flex;justify-content:center;align-items:center;height:100vh;background:%23333;margin:0%7D.board%7Bdisplay:grid;grid-template-columns:repeat(3,100px);gap:5px;background:%23111%7D.cell%7Bwidth:100px;height:100px;background:%23fff;border:none;font-size:24px;cursor:pointer;font-weight:bold%7D.cell:hover%7Bbackground:%23ddd%7D%3C/style%3E%3C/head%3E%3Cbody%3E%3Cdiv%3E%3Ch1 style=%22color:%23fff;text-align:center%22%3ETic Tac Toe%3C/h1%3E%3Cdiv class=%22board%22%3E%3Cbutton class=%22cell%22 onclick=%22play(0)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(1)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(2)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(3)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(4)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(5)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(6)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(7)%22%3E%3C/button%3E%3Cbutton class=%22cell%22 onclick=%22play(8)%22%3E%3C/button%3E%3C/div%3E%3Cp style=%22color:%23fff;text-align:center%22 id=%22status%22%3E%3C/p%3E%3C/div%3E%3Cscript%3Elet board=[%22%22,%22%22,%22%22,%22%22,%22%22,%22%22,%22%22,%22%22,%22%22],playerMove=!0;function play(e){board[e]%26%26(playerMove?board[e]=%22X%22:board[e]=%22O%22,updateBoard(),playerMove=!playerMove,setTimeout(aiMove,500))}function updateBoard(){document.querySelectorAll(%22.cell%22).forEach((e,t)%3D%3E{e.textContent=board[t]})}function aiMove(){let e=board.findIndex(t%3D%3E!t);e%3E-1%26%26(board[e]=%22O%22,updateBoard(),playerMove=!0)}document.getElementById(%22status%22).textContent=%22Your turn (X)%22%3C/script%3E%3C/body%3E%3C/html%3E'
    },
    {
        _id: '8',
        name: 'Flappy 2048',
        developer: 'Brain Training Co',
        category: 'games',
        rating: 4.5,
        icon: '/logo.webp',
        description: 'Combine Flappy Bird and 2048 mechanics in this HTML5 game!',
        gameType: 'html5',
        gameUrl: 'https://flappybird.io/'
    },
    {
        _id: '9',
        name: 'Space Shooter',
        developer: 'Action Games Inc',
        category: 'games',
        rating: 4.7,
        icon: '/logo.webp',
        description: 'Blast aliens in this exciting HTML5 space shooter!',
        gameType: 'html5',
        gameUrl: 'data:text/html,%3C!DOCTYPE html%3E%3Chtml%3E%3Chead%3E%3Ctitle%3ESpace Shooter%3C/title%3E%3Cstyle%3Ecanvas%7Bdisplay:block;margin:0 auto;background:%23001%7D%3C/style%3E%3C/head%3E%3Cbody%3E%3Ccanvas id=%22canvas%22 width=%22400%22 height=%22600%22%3E%3C/canvas%3E%3Cscript%3Econst canvas=document.getElementById(%22canvas%22),ctx=canvas.getContext(%222d%22);let player={x:canvas.width/2-15,y:canvas.height-30,width:30,height:30},bullets=[],enemies=[],score=0,gameRunning=!0;function drawPlayer(){ctx.fillStyle=%22%23FFF%22,ctx.fillRect(player.x,player.y,player.width,player.height)}function drawBullets(){ctx.fillStyle=%22%23FFFF00%22,bullets.forEach((t,i)%3D%3E{ctx.fillRect(t.x,t.y,5,10),t.y-=7,t.y%3C0%26%26bullets.splice(i,1)})}function drawEnemies(){ctx.fillStyle=%22%23FF0000%22,enemies.forEach((t,i)%3D%3E{ctx.fillRect(t.x,t.y,25,25),t.y+=3,t.y%3Ecanvas.height%26%26enemies.splice(i,1)})}function update(){bullets.forEach((t,i)%3D%3E{enemies.forEach((e,n)%3D%3E{t.x%3Ce.x+25%26%26t.x+5%3Ee.x%26%26t.y%3Ce.y+25%26%26t.y+10%3Ee.y%26%26(enemies.splice(n,1),bullets.splice(i,1),score+=10)})})}function draw(){ctx.fillStyle=%22%23001%22,ctx.fillRect(0,0,canvas.width,canvas.height),drawPlayer(),drawBullets(),drawEnemies(),update(),ctx.fillStyle=%22%23FFF%22,ctx.font=%2220px Arial%22,ctx.fillText(%22Score: %22+score,10,25),gameRunning%26%26requestAnimationFrame(draw)}document.addEventListener(%22keydown%22,t%3D%3E{%22ArrowLeft%22===t.key%26%26(player.x%3E0%26%26(player.x-=10)),%22ArrowRight%22===t.key%26%26(player.x%3Ccanvas.width-30%26%26(player.x+=10)),%22 %22===t.key%26%26bullets.push({x:player.x+12,y:player.y})}),setInterval(()%3D%3E{enemies.push({x:Math.random()*(canvas.width-25),y:0})},1000),draw()%3C/script%3E%3C/body%3E%3C/html%3E'
    },
    {
        _id: '10',
        name: 'Sudoku Master',
        developer: 'Logic Puzzles LLC',
        category: 'games',
        rating: 4.6,
        icon: '/logo.webp',
        description: 'Solve challenging HTML5 Sudoku puzzles!',
        gameType: 'html5',
        gameUrl: 'https://sudoku.com/'
    },

    // ===== PRODUCTIVITY APPS =====
    {
        _id: '11',
        name: 'NotePad Pro',
        developer: 'Tech Corp',
        category: 'apps',
        rating: 4.2,
        icon: '/logo.webp',
        description: 'Fast and reliable note-taking app with cloud sync'
    },
    {
        _id: '12',
        name: 'Task Manager',
        developer: 'Productivity Suite',
        category: 'apps',
        rating: 4.4,
        icon: '/logo.webp',
        description: 'Organize your daily tasks and boost productivity'
    },
    {
        _id: '13',
        name: 'Calendar Plus',
        developer: 'Schedule Masters',
        category: 'apps',
        rating: 4.3,
        icon: '/logo.webp',
        description: 'Advanced calendar with scheduling and reminders'
    },
    {
        _id: '14',
        name: 'File Manager Pro',
        developer: 'Storage Solutions',
        category: 'apps',
        rating: 4.5,
        icon: '/logo.webp',
        description: 'Organize and manage your files efficiently'
    },
    {
        _id: '15',
        name: 'PDF Reader',
        developer: 'Document Tech',
        category: 'apps',
        rating: 4.6,
        icon: '/logo.webp',
        description: 'Fast PDF viewer with annotation tools'
    },

    // ===== BOOKS =====
    {
        _id: '16',
        name: 'The Great Adventure',
        developer: 'Publisher Inc',
        category: 'books',
        rating: 4.7,
        icon: '/logo.webp',
        description: 'An epic tale of adventure and discovery'
    },
    {
        _id: '17',
        name: 'Science Explained',
        developer: 'Educational Press',
        category: 'books',
        rating: 4.5,
        icon: '/logo.webp',
        description: 'Learn science concepts in an easy-to-understand way'
    },
    {
        _id: '18',
        name: 'Self Help Guide',
        developer: 'Life Coaches',
        category: 'books',
        rating: 4.6,
        icon: '/logo.webp',
        description: 'Transform your life with proven strategies'
    },
    {
        _id: '19',
        name: 'Programming Basics',
        developer: 'Tech Publishers',
        category: 'books',
        rating: 4.8,
        icon: '/logo.webp',
        description: 'Learn programming from scratch'
    },
    {
        _id: '20',
        name: 'History Chronicles',
        developer: 'History Press',
        category: 'books',
        rating: 4.4,
        icon: '/logo.webp',
        description: 'Explore fascinating historical events'
    },

    // ===== ENTERTAINMENT APPS =====
    {
        _id: '21',
        name: 'Movie Stream',
        developer: 'Entertainment Plus',
        category: 'apps',
        rating: 4.7,
        icon: '/logo.webp',
        description: 'Stream thousands of movies and TV shows'
    },
    {
        _id: '22',
        name: 'Music Player Pro',
        developer: 'Audio Studios',
        category: 'apps',
        rating: 4.5,
        icon: '/logo.webp',
        description: 'High-quality music player with great features'
    },
    {
        _id: '23',
        name: 'Photo Editor',
        developer: 'Creative Tools',
        category: 'apps',
        rating: 4.6,
        icon: '/logo.webp',
        description: 'Professional photo editing with filters and effects'
    },
    {
        _id: '24',
        name: 'Video Maker',
        developer: 'Media Studios',
        category: 'apps',
        rating: 4.4,
        icon: '/logo.webp',
        description: 'Create stunning videos with templates and effects'
    },

    // ===== UTILITY APPS =====
    {
        _id: '25',
        name: 'Calculator Plus',
        developer: 'Utility Apps',
        category: 'apps',
        rating: 4.3,
        icon: '/logo.webp',
        description: 'Advanced calculator with scientific functions'
    },
    {
        _id: '26',
        name: 'Weather Forecast',
        developer: 'Weather Services',
        category: 'apps',
        rating: 4.5,
        icon: '/logo.webp',
        description: 'Real-time weather updates and forecasts'
    },
    {
        _id: '27',
        name: 'QR Scanner',
        developer: 'Quick Tools',
        category: 'apps',
        rating: 4.4,
        icon: '/logo.webp',
        description: 'Fast and accurate QR code scanner'
    }
];

// Create a new app submission
router.post('/', (req, res) => {
    try {
        const {
            name,
            developer,
            category,
            description,
            icon,
            rating,
            gameType,
            gameUrl
        } = req.body;

        if (!name || !developer || !category || !description) {
            return res.status(400).json({ message: 'Missing required app fields' });
        }

        const newApp = {
            _id: String(Date.now()),
            name,
            developer,
            category,
            description,
            icon: icon || '/logo.webp',
            rating: Number(rating) || 4.5,
            gameType: gameType || 'none',
            gameUrl: gameType === 'html5' ? gameUrl || '' : ''
        };

        sampleApps.push(newApp);
        res.status(201).json({ success: true, app: newApp });
    } catch (error) {
        console.error('Error creating app:', error);
        res.status(500).json({ message: 'Error creating app', error: error.message });
    }
});

// Get all apps with optional category filter
router.get('/', (req, res) => {
    const { category } = req.query;
    if (category && category !== 'all') {
        const filteredApps = sampleApps.filter(app => app.category === category);
        res.json(filteredApps);
    } else {
        res.json(sampleApps);
    }
});

// Get single app by ID
router.get('/:id', (req, res) => {
    const app = sampleApps.find(app => app._id === req.params.id);
    if (app) {
        res.json(app);
    } else {
        res.status(404).json({ message: 'App not found' });
    }
});

// AI Recommendations endpoint
router.post('/recommendations/get', (req, res) => {
    try {
        const { viewedAppIds = [], preferredCategories = [] } = req.body;

        // Get apps user hasn't viewed yet
        const unviewedApps = sampleApps.filter(app => !viewedAppIds.includes(app._id));

        // Score each app based on various factors
        const scoredApps = unviewedApps.map(app => {
            let score = app.rating || 0; // Base score from rating

            // Boost score if app is in preferred categories
            if (preferredCategories.includes(app.category)) {
                score += 2;
            }

            // Find similar apps and boost score
            const similarApps = unviewedApps.filter(a => 
                a.category === app.category && a._id !== app._id
            );
            if (similarApps.length > 0) {
                const avgCategoryRating = similarApps.reduce((sum, a) => sum + a.rating, 0) / similarApps.length;
                if (app.rating > avgCategoryRating) {
                    score += 1;
                }
            }

            return { ...app, score };
        });

        // Sort by score and get top 8 recommendations
        const recommendations = scoredApps
            .sort((a, b) => b.score - a.score)
            .slice(0, 8)
            .map(({ score, ...app }) => app); // Remove score from response

        res.json({
            success: true,
            recommendations,
            message: 'AI-powered app recommendations based on your preferences'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error generating recommendations',
            error: error.message
        });
    }
});

// Get trending apps (AI-curated)
router.get('/ai/trending', (req, res) => {
    try {
        // Sort apps by rating and get top 12
        const trendingApps = [...sampleApps]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 12);

        res.json({
            success: true,
            apps: trendingApps,
            message: 'Trending apps curated by AI'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching trending apps',
            error: error.message
        });
    }
});

module.exports = router;
