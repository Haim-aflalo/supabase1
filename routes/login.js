import express from 'express';
import { supabase } from '../connection.js';

export const loginRoute = express.Router();

loginRoute.post('/', async (req, res) => {
  try {
    const body = req.body;
    if (body.username && body.password) {
      const { data: users } = await supabase
        .from('users')
        .select('username')
        .eq('username', body.username)
        .eq('password', body.password);
      users.length > 0
        ? res.send('Login successful')
        : res.send('Wrong username or password');
    } else {
      res.status(400).send('Invalid Body');
    }
  } catch (error) {
    console.error({ error: error });
  }
});
