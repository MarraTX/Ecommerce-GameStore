import { Game } from "../models/Game.js";

export const listGames = async (req, res, next) => {
  try {
    const { platform, genre, q } = req.query;
    const filter = {};
    if (platform) filter.platform = platform;
    if (genre) filter.genre = genre;
    if (q) filter.title = { $regex: q, $options: "i" };

    const games = await Game.find(filter).sort({ createdAt: -1 });
    res.json(games);
  } catch (err) {
    next(err);
  }
};

export const createGame = async (req, res, next) => {
  try {
    const game = await Game.create(req.body);
    res.status(201).json(game);
  } catch (err) {
    next(err);
  }
};
