import express from 'express';
import { healthRoute } from './routes/debug.js';
import { loginRoute } from './routes/login.js';
import { productRoute } from './routes/product.js';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/health', healthRoute);
app.use('/login', loginRoute);
app.use('/products', productRoute);

app.listen(port, function (err) {
  console.log('Server listening on Port', port);
});
