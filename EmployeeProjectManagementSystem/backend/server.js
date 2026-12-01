import dotenv from 'dotenv';
dotenv.config();
const { default: app, connectDatabase } = await import('./app.js');
const port = process.env.PORT || 5000;
try {
  await connectDatabase();
  app.listen(port, () => console.log(`Employee Management API listening on ${port}`));
} catch (error) {
  console.error('Database connection failed:', error.message);
  process.exit(1);
}
