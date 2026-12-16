# API Notes

Base URL: `http://localhost:5000/api`

All endpoints except `/health`, `/auth/register`, and `/auth/login` require `Authorization: Bearer <JWT>`.

Success responses generally use `{ "success": true, "data": ... }`. Errors use `{ "success": false, "message": "..." }`.

## Example: create project

`POST /projects`

```json
{
  "name": "Payments API",
  "key": "PAY",
  "description": "Transaction processing service",
  "environment": "staging"
}
```

## Example: create service

`POST /services`

```json
{
  "name": "API Gateway",
  "project": "<project ObjectId>",
  "environment": "production"
}
```

## Example: create incident

`POST /incidents`

```json
{
  "title": "Elevated response latency",
  "description": "Latency above the internal threshold",
  "severity": "high"
}
```

## Example: create deployment record

`POST /deployments`

```json
{
  "version": "v1.2.0",
  "environment": "staging",
  "project": "<project ObjectId>",
  "commit": "a1b2c3d"
}
```
