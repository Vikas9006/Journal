import express from "express";
import cors from "cors";

import router from "./routes";

const app = express();

app.use(cors());
app.use(express.json());

app.post('/test', (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

// Mount all routes under /api
app.use('/api', router);

export default app;
