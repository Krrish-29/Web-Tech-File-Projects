const mysql = require('mysql2/promise');

async function run() {
  const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: 'root123',
    database: 'testdb',
  });

  // Create table
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100)
    )
  `);

  // Insert data
  await pool.query(`
    INSERT INTO users (name, email)
    VALUES ('Krrish', 'krrish@example.com')
  `);

  console.log("Table ready & data inserted");

  // Fetch data
  const [rows] = await pool.query('SELECT * FROM users');
  console.log(rows);
}

run().catch(err => console.error(err));