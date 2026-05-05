import userEmitter from '../events/eventemitter.js';

import pool from '../db/index.js';


userEmitter.on('user:registered', async (user) => {
  console.log(` Event mila: user:registered — ${user.email}`);

  await pool.query(
    'INSERT INTO notifications (user_id, message) VALUES ($1, $2)',
    [user.id, `Welcome ${user.name}! Account .`]
  );

  console.log('Notification ');
});