import dotenv from 'dotenv';
dotenv.config();
const { default: app } = await import('../app.js');
export default app;
