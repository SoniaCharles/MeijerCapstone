const express = require('express');
const path = require('path');
const sql = require('mssql');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, 'build')));

// SQL Server connection configuration
const sqlConfig = {
  user: 'mperks-simplygive24-server-admin', // MSSQL server admin
  password: 'meijercapstone24#', // MSSQL password
  server: 'mperks-simplygive24-server.database.windows.net', // MSSQL servername
  database: 'mperks-simplygive24-database', // MSSQL DB
  options: {
    encrypt: true,
    trustServerCertificate: false,
  },
};


app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
 
    let pool = await sql.connect(sqlConfig);

 
    let result = await pool.request()
      .input('username', sql.NVarChar(50), username)  // Email (nvarchar(50))
      .input('password', sql.NVarChar(50), password)  // Password (nvarchar(50))
      .query('SELECT * FROM Customers WHERE Email = @username AND Password = @password');

    if (result.recordset.length > 0) {
      
      res.json({ success: true, message: 'Login successful!' });
    } else {
     
      res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

  } catch (err) {
    console.error('SQL error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

