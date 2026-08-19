import express from 'express';
import cors from 'cors';
import courseRoutes from './routes/courseRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';



const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(200).json({
        success: true,
        message: "Course CURD API is running"
    })
})


app.use('/api/courses', courseRoutes);



app.use(notFound);

app.use(errorHandler);

export default app;