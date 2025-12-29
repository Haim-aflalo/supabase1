import express from 'express';
import { supabase } from '../connection.js';

export const productRoute = express.Router();

productRoute.get('/', async (req, res) => {
  try {
    const headers = req.headers;
    if (headers.username && headers.password) {
      const { data: user } = await supabase
        .from('users')
        .select('username')
        .eq('username', headers.username)
        .eq('password', headers.password);
      if (user.length > 0) {
        const { data: products } = await supabase.from('products').select();
        return res.status(200).json(products);
      } else {
        res.status(404).send('User Not Found');
      }
    } else {
      res.status(400).send('Invalid Body');
    }
  } catch (error) {
    res.status(500).send('Server error');
  }
});
