const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./db");
const seedData = require("./seed");
const { Episode, Character, Scene, News, Quiz, Quote, Wallpaper, Message, MessageLike } = require("./models");
// axios is needed for real WeChat API calls in future
const axios = require("axios");

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "public")));

// Connect to Database
connectDB().then(() => {
    // Seed data if empty
    seedData();
});

// API Endpoints - Now using MongoDB Models

// Episodes
app.get("/api/episodes", async (req, res) => {
    try {
        const episodes = await Episode.find();
        // The original API returned an array directly, but episodes.js had { seasons: [...] }
        // Our seeder inserts the seasons array.
        res.json(episodes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Characters
app.get("/api/characters", async (req, res) => {
    try {
        const characters = await Character.find();
        res.json(characters);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Scenes
app.get("/api/scenes", async (req, res) => {
    try {
        const scenes = await Scene.find();
        res.json(scenes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// News
app.get("/api/news", async (req, res) => {
    try {
        const news = await News.find();
        res.json(news);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Quiz
app.get("/api/quiz", async (req, res) => {
    try {
        const quiz = await Quiz.findOne(); // Assuming single quiz document
        res.json(quiz);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Quotes
app.get("/api/quotes", async (req, res) => {
    try {
        const quotes = await Quote.find();
        
        // guess.js expects { list: [...], candidateCharacters: [...] }
        const candidateCharacters = [
            { id: 'eleven', name: '十一 (Eleven)' },
            { id: 'mike', name: '迈克 (Mike)' },
            { id: 'dustin', name: '达斯汀 (Dustin)' },
            { id: 'lucas', name: '卢卡斯 (Lucas)' },
            { id: 'will', name: '威尔 (Will)' },
            { id: 'joyce', name: '乔伊斯 (Joyce)' },
            { id: 'hopper', name: '霍普 (Hopper)' },
            { id: 'max', name: '麦克斯 (Max)' },
            { id: 'eddie', name: '艾迪 (Eddie)' },
            { id: 'nancy', name: '南希 (Nancy)' },
            { id: 'robin', name: '罗宾 (Robin)' },
            { id: 'bob', name: '鲍勃 (Bob)' },
            { id: 'jonathan', name: '乔纳森 (Jonathan)' },
            { id: 'vecna', name: '维克纳 (Vecna)' }
        ];

        res.json({
            list: quotes,
            candidateCharacters: candidateCharacters
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Wallpapers
app.get("/api/wallpapers", async (req, res) => {
    try {
        const wallpapers = await Wallpaper.find();
        // Construct full URL in frontend or here. 
        // The model already has 'url' and 'thumbnail' properly seeded.
        res.json(wallpapers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Community Features (Real Backend) ---

// Get Messages
app.get("/api/messages", async (req, res) => {
    try {
        // Return latest 50 messages, sorted by time desc
        const messages = await Message.find().sort({ time: -1 }).limit(50);

        // 如果传入了 userId，则附带返回每条留言的 liked 状态
        const userId = req.query.userId;
        if (userId) {
            const ids = messages.map(m => m._id);
            const likedRecords = await MessageLike.find({
                userId: userId,
                messageId: { $in: ids }
            }).select('messageId');
            const likedSet = new Set(likedRecords.map(r => String(r.messageId)));
            const result = messages.map(m => {
                const obj = m.toObject();
                obj.liked = likedSet.has(String(m._id));
                return obj;
            });
            return res.json(result);
        }

        // 未携带 userId 时，liked 默认 false
        const result = messages.map(m => {
            const obj = m.toObject();
            obj.liked = false;
            return obj;
        });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Post Message
app.post("/api/messages", async (req, res) => {
    try {
        const { nickname, content } = req.body;
        if (!content) {
            return res.status(400).json({ errCode: 1, errMsg: "Content is required" });
        }
        
        // In a real app, we would use external Content Security API here
        // For compliance, we keep the check logic but move it to a service layer conceptually
        // Here we just save it.
        
        const newMessage = new Message({
            nickname: nickname || "Stranger",
            content,
            time: new Date(),
            likes: 0
        });
        
        await newMessage.save();
        res.json({ errCode: 0, errMsg: "ok", data: newMessage });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Like Message - 持久化点赞数据（基于 userId + messageId 关系）
app.post("/api/messages/:id/like", async (req, res) => {
    try {
        const { id } = req.params;
        const { liked, userId } = req.body;

        if (!id) {
            return res.status(400).json({ errCode: 1, errMsg: "Message id is required" });
        }
        // userId 缺失必须返回错误，不能默认加赞
        if (!userId) {
            return res.status(400).json({ errCode: 1, errMsg: "userId is required" });
        }
        if (typeof liked !== 'boolean') {
            return res.status(400).json({ errCode: 1, errMsg: "liked must be boolean" });
        }

        const message = await Message.findById(id);
        if (!message) {
            return res.status(404).json({ errCode: 1, errMsg: "Message not found" });
        }

        if (liked) {
            // 添加点赞关系；若已存在则不重复加
            try {
                await MessageLike.create({ userId, messageId: id });
                message.likes = (message.likes || 0) + 1;
                await message.save();
            } catch (e) {
                // 唯一索引冲突说明已点赞，幂等处理
                if (e && e.code !== 11000) throw e;
            }
        } else {
            // 取消点赞：仅当存在关系时才递减计数
            const removed = await MessageLike.findOneAndDelete({ userId, messageId: id });
            if (removed) {
                message.likes = Math.max(0, (message.likes || 0) - 1);
                await message.save();
            }
        }

        res.json({
            errCode: 0,
            errMsg: "ok",
            data: {
                _id: message._id,
                likes: message.likes,
                liked: liked
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Content Safety Check (Enhanced Mock / Placeholder for Real API)
app.post("/api/check-content", async (req, res) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ errCode: 1, errMsg: "Content is empty" });
  }

  // 1. In a real scenario, get Access Token from WeChat
  // const token = await getAccessToken();
  
  // 2. Call msgSecCheck
  // const result = await axios.post(`https://api.weixin.qq.com/wxa/msg_sec_check?access_token=${token}`, { content });

  // 3. For this project, we simulate the *structure* of a real check
  // Mock sensitive words
  const sensitiveWords = ["敏感词", "暴力", "色情", "赌博"]; 
  const hasSensitiveWord = sensitiveWords.some((word) =>
    content.includes(word),
  );

  if (hasSensitiveWord) {
    return res.json({ errCode: 87014, errMsg: "risky content" });
  }

  return res.json({ errCode: 0, errMsg: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
