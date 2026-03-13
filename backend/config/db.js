import mongoose from 'mongoose';

const connectDB = async () => {
  let connected = false;
  let retries = 5;

  while (!connected && retries > 0) {
    try {
      const conn = await mongoose.connect(process.env.MONGO_URI, {
        tls: true,
        serverSelectionTimeoutMS: 5000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      connected = true;
      
      // Prevent random SSL drops from crashing the server
      mongoose.connection.on('error', err => {
        console.error(`MongoDB Connection Error Caught (prevented crash): ${err.message}`);
      });
    } catch (error) {
      console.error(`MongoDB Initial Connection Error: ${error.message}. Retrying... (${retries} left)`);
      retries -= 1;
      await new Promise(res => setTimeout(res, 2000)); // wait 2 seconds before retry
    }
  }

  if (!connected) {
    console.error('Failed to connect to MongoDB after 5 retries. Exiting.');
    process.exit(1);
  }
};

export default connectDB;
