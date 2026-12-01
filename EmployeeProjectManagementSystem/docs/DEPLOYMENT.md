# Deployment notes
1. Build the React app (`cd frontend && npm run build`) and host `dist` on S3 behind CloudFront.
2. Run the Express API on EC2 or a managed Node host behind HTTPS.
3. Use MongoDB Atlas; restrict network access to the backend host.
4. Configure Route 53 DNS and ACM TLS certificate. Redirect HTTP to HTTPS.
5. Set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, `CLIENT_URL` as server environment variables. Set `VITE_API_URL` before frontend build.
6. Use least-privilege IAM roles, security groups, CloudWatch logs/alarms and database backups.
No live deployment is included; deploy using your own cloud account and never commit credentials.
