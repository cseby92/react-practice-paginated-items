import express from "express";
import cors, {type CorsOptions} from 'cors';
import {type RequestHandler} from "express-serve-static-core";
import type { Request, Response } from "express-serve-static-core";


const app = express();
const PORT = 3001;
const PAGE_SIZE = 10;
const NUMBER_OF_ITEMS = 100;

type item = {
    id: number;
    name: string;
    createdAt: Date;
};

const randomItems: item[] = Array.from({length: NUMBER_OF_ITEMS}, (_, i) => ({
    id : i+1,
    name : `Item ${i+1}`,
    createdAt: new Date(),
}));


const corsOptions: CorsOptions = {
    origin: 'http://localhost:5173',
};
app.use(cors(corsOptions) as unknown as RequestHandler);

//items?pgage=10
app.get("/items",async (req: Request, res: Response) => {
    const page = parseQueryNumber(req.query.page, 1);
    const items = randomItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    if (Math.random() <= 0.1) {
        res.status(500).json({
            error : 'Something went wrong :(',
        })
    }

    await new Promise(r => setTimeout(r, 500));


    res.json({
        items,
        page,
        totalPages: Math.ceil(items.length / PAGE_SIZE)
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);})


function parseQueryNumber(value: string | undefined, defaultValue = 1): number {
    const parsed = parseInt(value ?? "", 10);
    return isNaN(parsed) ? defaultValue : parsed;
}