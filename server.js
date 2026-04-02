const express = require('express');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

function getDefaultConfig() {
  return {
    host: process.env.DB_HOST || '',
    port: process.env.DB_PORT || '3306',
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || '',
    ssl: process.env.DB_SSL === 'true'
  };
}

app.get('/', (req, res) => {
  res.render('index', {
    config: getDefaultConfig(),
    result: null,
    error: null
  });
});

app.post('/test-connection', async (req, res) => {
  const config = {
    host: req.body.host,
    port: Number(req.body.port || 3306),
    user: req.body.user,
    password: req.body.password,
    database: req.body.database,
    ssl: req.body.ssl === 'on'
  };

  let connection;

  try {
    connection = await mysql.createConnection({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      database: config.database,
      ssl: config.ssl ? { rejectUnauthorized: false } : undefined,
      connectTimeout: 10000
    });

    const [rows] = await connection.query('SELECT DATABASE() AS currentDatabase, NOW() AS serverTime');
    const [tables] = await connection.query('SHOW TABLES');

    res.render('index', {
      config,
      error: null,
      result: {
        message: 'Connection successful ✅',
        currentDatabase: rows[0]?.currentDatabase || config.database,
        serverTime: rows[0]?.serverTime,
        tables
      }
    });
  } catch (error) {
    res.render('index', {
      config,
      result: null,
      error: {
        message: 'Connection failed ❌',
        details: error.message
      }
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
