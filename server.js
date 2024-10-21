// const express = require('express');
// const path = require('path');
// const sql = require('mssql');
// const bodyParser = require('body-parser');
// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(bodyParser.json());

// app.use(express.static(path.join(__dirname, 'build')));

// // SQL Server connection configuration
// const sqlConfig = {
//   user: 'mperks-simplygive24-server-admin', 
//   password: 'meijercapstone24#', 
//   server: 'mperks-simplygive24-server.database.windows.net', 
//   database: 'mperks-simplygive24-database', 
//   options: {
//     encrypt: true,
//     trustServerCertificate: false,
//   },
// };

// // Route to handle account creation
// app.post('/create-account', async (req, res) => {
//   const { firstName, lastName, email, phoneNumber, password } = req.body;

//   try {
//     let pool = await sql.connect(sqlConfig);
//     await pool.request()
//       .input('firstName', sql.NVarChar(50), firstName)
//       .input('lastName', sql.NVarChar(50), lastName)
//       .input('email', sql.NVarChar(50), email)
//       .input('phoneNumber', sql.NVarChar(15), phoneNumber)
//       .input('password', sql.NVarChar(50), password) 
//       .query('INSERT INTO Customers (FirstName, LastName, Email, Phone1, Password) VALUES (@firstName, @lastName, @email, @phoneNumber, @password)');

//     res.json({ success: true, message: 'Account created successfully!' });
//   } catch (err) {
//     console.error('SQL error:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });

// app.post('/login', async (req, res) => {
//   const { username, password } = req.body;

//   try {
//     let pool = await sql.connect(sqlConfig);
//     let result = await pool.request()
//       .input('username', sql.NVarChar(50), username)
//       .input('password', sql.NVarChar(50), password)
//       .query('SELECT FirstName, LastName FROM Customers WHERE Email = @username AND Password = @password');

//     if (result.recordset.length > 0) {
//       const user = result.recordset[0];
//       // Set session or token if needed
//       res.json({ success: true, message: 'Login successful!', firstName: user.FirstName, lastName: user.LastName });
//     } else {
//       res.json({ success: false, message: 'Invalid username or password' });
//     }
//   } catch (err) {
//     console.error('SQL error during login:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });


// // Serve static files for React app
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, 'build', 'index.html'));
// });

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });


const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'build')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname,'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
