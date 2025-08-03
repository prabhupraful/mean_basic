const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

const PORT = 3000;

app.use(cors());
app.use(express.json());

const customersRouter = require('./routes/customers');

app.use('/api/customers', customersRouter);

app.get('/', (req, res) => {
    res.send('Welcome to customer API');
});

app.listen(PORT, (error) => {
    if(!error){
        console.log(`Server started on port` , PORT);
    }
    error => {
        console.error('Error starting server:', error);    
    } 
});

connectDB().catch((error) => console.error(error));

async function connectDB() {
    const connectionString="mongodb+srv://prabhuwebuild:Prabhu123@clustertest.1ue1rrh.mongodb.net/?retryWrites=true&w=majority&appName=ClusterTest";
    await mongoose.connect(connectionString);
    mongoose.set('strictQuery', true);
}

