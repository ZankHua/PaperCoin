// Mongodb database connection parameters

module.exports = {
    HOST: process.env.MONGODB_HOST || "127.0.0.1",
    PORT: Number(process.env.MONGODB_PORT || 27017),
    DB: process.env.MONGODB_DB || "papertrade_db"
};
