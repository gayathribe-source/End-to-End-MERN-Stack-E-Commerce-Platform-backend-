const mongoose = require ("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.dbPort);
        console.log("Database connected");

    } catch (error) {
        console.log ("Error connectiong database",error.message);
        process.exit(1);
    }  
};

module.exports = dbConnection;