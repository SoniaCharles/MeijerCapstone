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


// Add this new route to handle account creation
app.post('/create-account', async (req, res) => {
  const { firstName, lastName, email, phoneNumber, password } = req.body;

  try {
      let pool = await sql.connect(sqlConfig);
      await pool.request()
          .input('firstName', sql.NVarChar(50), firstName)
          .input('lastName', sql.NVarChar(50), lastName)
          .input('email', sql.NVarChar(50), email)
          .input('phoneNumber', sql.NVarChar(15), phoneNumber) // Adjust size based on your database
          .input('password', sql.NVarChar(50), password) // Ensure to hash the password in production
          .query('INSERT INTO Customers (FirstName, LastName, Email, Phone1, Password) VALUES (@firstName, @lastName, @email, @phoneNumber, @password)');

      res.json({ success: true, message: 'Account created successfully!' });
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

