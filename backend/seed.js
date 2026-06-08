const mongoose = require('mongoose');
const { Episode, Character, Scene, News, Quiz, Quote, Wallpaper } = require('./models');

// Require original data
const episodesData = require('./data/episodes');
const charactersData = require('./data/characters');
const scenesData = require('./data/scenes');
const newsData = require('./data/news');
const quizData = require('./data/quiz');
const quotesData = require('./data/quotes');

const seedData = async () => {
    try {
        // Check if data exists - simplest check is looking for episodes
        const count = await Episode.countDocuments();
        if (count > 0) {
            console.log('Database already seeded. Skipping...');
            return;
        }

        console.log('Seeding database...');

        // Episodes: data structure might need adjustment
        // episodes.js exports { seasons: [...] }
        if (episodesData.seasons) {
            await Episode.insertMany(episodesData.seasons);
        }

        // Characters
        if (charactersData.list) {
            await Character.insertMany(charactersData.list);
        }

        // Scenes
        if (scenesData.list) {
            await Scene.insertMany(scenesData.list);
        }

        // News
        if (newsData.list) {
            await News.insertMany(newsData.list);
        }

        // Quiz - single object usually
        // If quizData is the object itself, wrap in array or save single
        // Schema defines it as a document.
        if (quizData) {
            const quiz = new Quiz(quizData);
            await quiz.save();
        }

        // Quotes - array in .list
        if (quotesData && quotesData.list) {
           await Quote.insertMany(quotesData.list);
        }

        // Wallpapers - we used a hardcoded list in index.js previously.
        // We need to move that data here or create a new data file.
        // For now, let's seed the ones we defined in index.js
        const wallpapers = [
            {
              id: "wp_001",
              title: "霍金斯小镇",
              desc: "Hawkins Town - 宁静下的暗流",
              filename: "home.png"
            },
            {
              id: "wp_002",
              title: "街机厅之夜",
              desc: "Arcade Night - 80年代复古霓虹",
              filename: "game.png"
            },
            {
              id: "wp_003",
              title: "逆世界",
              desc: "The Upside Down - 另一个维度的恐惧",
              filename: "tv.png"
            },
             {
              id: "wp_005",
              title: "夺心魔",
              desc: "Mind Flayer - 阴影中的主宰",
              filename: "home-active.png"
            }
        ];
        
        const wallpaperDocs = wallpapers.map(wp => ({
            ...wp,
            url: `/public/wallpapers/${wp.filename}`,
            thumbnail: `/public/wallpapers/${wp.filename}`
        }));
        
        await Wallpaper.insertMany(wallpaperDocs);

        console.log('Database seeded successfully!');
    } catch (err) {
        console.error('Seeding error:', err);
    }
};

module.exports = seedData;
