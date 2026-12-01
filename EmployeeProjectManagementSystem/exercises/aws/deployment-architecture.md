# AWS architecture
```text
Browser --HTTPS--> Route 53 --> CloudFront + ACM
                                  |             |
                              S3 React       HTTPS API origin
                                             Load Balancer
                                                  |
                                              EC2 Node API
                                                  |
                                         restricted network/TLS
                                                  |
                                           MongoDB Atlas
IAM least-privilege roles | Secrets Manager/Parameter Store | CloudWatch logs/alarms
```
Build React and upload `dist` to S3, serve via CloudFront. Run Express on EC2 behind an HTTPS load balancer. Keep database access restricted to backend. Use Route 53 for DNS, ACM for TLS, IAM roles for least privilege, Secrets Manager for secrets, CloudWatch for monitoring, and backups. MongoDB Atlas is used for this MERN variant; RDS is more suitable for relational SQL variants.
