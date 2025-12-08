import mongoose from 'mongoose'

async function initDatabase() {
    const dbUrl = `mongodb://localhost:27017`;
    const dbName = 'volcanoes';
    
    try {
        await mongoose.connect(dbUrl, { dbName });

        console.log('DB connected succesfully');
    } catch (error) {
        console.log('DB connection failed');
        console.log(error.message);
        
        
    }
    
}

export default initDatabase;