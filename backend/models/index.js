const mongoose = require('mongoose');

// Episode Schema (Actually maps to a "Season" object in data)
const episodeSchema = new mongoose.Schema({
    id: Number,
    title: String,
    year: String,
    episodes: Number, // Count of episodes
    synopsis: String,
    characters: [String], // Array of character IDs
    quotes: [{
        text: String,
        speaker: String
    }],
    tags: [String]
});

// Character Schema
const characterSchema = new mongoose.Schema({
    id: String,
    name: String,
    realName: String,
    actor: String,
    description: String,
    features: [String],
    quotes: [String], // Array of strings
    firstSeason: Number,
    status: String,
    image: String // Optional, constructed in frontend or API
});

// Scene Schema
const sceneSchema = new mongoose.Schema({
    id: String,
    name: String,
    category: String,
    description: String,
    relatedCharacters: [String],
    seasons: [Number],
    keyFacts: [String]
});

// News Schema
const newsSchema = new mongoose.Schema({
    id: String,
    title: String,
    date: String,
    category: String,
    summary: String,
    content: String,
    tags: [String]
});

// Quiz Schema
const quizSchema = new mongoose.Schema({
    questions: [{
        id: Number,
        question: String,
        options: [{
            text: String,
            character: String
        }]
    }],
    results: mongoose.Schema.Types.Mixed // Flexible structure for results map
});

// Quote Schema
const quoteSchema = new mongoose.Schema({
    id: String,
    text: String,
    speaker: String,
    speakerName: String,
    season: Number,
    difficulty: Number
});

// Wallpaper Schema
const wallpaperSchema = new mongoose.Schema({
    id: String,
    title: String,
    desc: String,
    filename: String,
    url: String, // Constructed URL
    thumbnail: String // Constructed URL
});

// Message Schema (New for Community)
const messageSchema = new mongoose.Schema({
    nickname: String,
    content: String,
    time: { type: Date, default: Date.now },
    likes: { type: Number, default: 0 }
});

// MessageLike Schema - 记录 userId 与 messageId 的点赞关系
const messageLikeSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    messageId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: 'Message' },
    time: { type: Date, default: Date.now }
});
// 同一用户对同一留言只能有一条点赞记录
messageLikeSchema.index({ userId: 1, messageId: 1 }, { unique: true });

module.exports = {
    Episode: mongoose.model('Episode', episodeSchema),
    Character: mongoose.model('Character', characterSchema),
    Scene: mongoose.model('Scene', sceneSchema),
    News: mongoose.model('News', newsSchema),
    Quiz: mongoose.model('Quiz', quizSchema),
    Quote: mongoose.model('Quote', quoteSchema),
    Wallpaper: mongoose.model('Wallpaper', wallpaperSchema),
    Message: mongoose.model('Message', messageSchema),
    MessageLike: mongoose.model('MessageLike', messageLikeSchema)
};
