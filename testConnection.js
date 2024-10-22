// const sql = require('mssql');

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

// (async function () {
//   try {
//     let pool = await sql.connect(sqlConfig);
//     console.log('Connected to the database successfully');
//     let result = await pool.request().query('SELECT 1 as number');
//     console.log(result);
//   } catch (err) {
//     console.error('Database connection error:', err);
//   }
// })();
