# This is ${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} Service

This microservice for the **${{ values.project_name | capitalize }}** platform, built with TypeScript, Express.js, and PostgreSQL.

## Overview

The ${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} Service is responsible for handling authentication-related operations within the ${{ values.project_name | capitalize }} ecosystem.

### Service Information

| Property | Value |
| --- | --- |
| Service Name | `${{values.project_name}}-${{values.app_name}}-service` |
| Language | TypeScript |
| Framework | Express.js |
| Database | PostgreSQL |
| Port | `5009` |
| Docker Image | `${{values.project_name}}-${{values.app_name}}-service:latest` |

### Welcome Message

```json
{
  "service": "${{values.project_name}}-${{values.app_name}}-service",
  "message": "Welcome to ${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} API",
  "database": "Postgres SQL",
  "language": "TypeScript",
  "framework": "Express"
}
```

---

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL
- Docker
- Docker network (`${{values.project_name}}-network`)

---

## Database Setup

${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} Service uses PostgreSQL as its database.

### 1. Create Database User

Connect to PostgreSQL and execute:

```sql
CREATE USER auth_user WITH PASSWORD 'auth_123';
```

### 2. Create Database

```sql
CREATE DATABASE auth OWNER auth_user;
```

### 3. Grant Database Creation Permission

```sql
ALTER ROLE auth_user CREATEDB;
```

---

## Environment Variables

Configure the following environment variables:

| Variable | Description | Example |
| --- | --- | --- |
| `DB_HOST` | PostgreSQL hostname | `${{values.project_name}}-postgres` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USER` | Database username | `auth_user` |
| `DB_PASSWORD` | Database password | `auth_123` |
| `DB_NAME` | Database name | `auth` |

Make sure your environment configuration matches your PostgreSQL setup.

---

## Installation & Local Development

### 1. Clone the Repository

```bash
git clone https://github.com/smikey1org/${{values.project_name}}-${{values.app_name}}-service
cd ${{values.project_name}}-${{values.app_name}}-service
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root and configure your database credentials.

### 4. Start the Development Server

```bash
npm run dev
```

The authentication service will start on:

```text
http://localhost:5009
```

---

## Docker Deployment

The service can be deployed as a Docker container.

### 1. Build Docker Image

```bash
docker build -t ${{values.project_name}}-${{values.app_name}}-service:latest .
```

### 2. Create Docker Network

If the network does not already exist:

```bash
docker network create ${{values.project_name}}-network
```

### 3. Run Auth Service

```bash
docker run -dit \
  --name ${{values.project_name}}-${{values.app_name}} \
  --network ${{values.project_name}}-network \
  -e DB_HOST=${{values.project_name}}-postgres \
  -e DB_PORT=5432 \
  -e DB_USER=auth_user \
  -e DB_PASSWORD=auth_123 \
  -e DB_NAME=auth \
  -p 5001:5001 \
  auth-service:latest
```

**Important:** Make sure your PostgreSQL container is running on the same Docker network and is accessible using the hostname `${{values.project_name}}-postgres`.

### 4. Verify Container Status

```bash
docker ps
```

### 5. View Container Logs

```bash
docker logs -f ${{values.project_name}}-${{values.app_name}}
```

### 6. Stop the Container

```bash
docker stop ${{values.project_name}}-${{values.app_name}}
```

### 7. Remove the Container

```bash
docker rm ${{values.project_name}}-${{values.app_name}}
```

---

## Service Availability

Once the service is running, access the API using:

```text
http://localhost:5009
```

The root endpoint should return the service information:

```json
{
  "service": "${{values.project_name}}-${{values.app_name}}-service",
  "message": "Welcome to ${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} API",
  "database": "Postgres SQL",
  "language": "TypeScript",
  "framework": "Express"
}
```

---

## Project Architecture

The ${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} Service is part of the ${{ values.project_name | capitalize }} microservices ecosystem.

```text
                 SHOPIVO ECOSYSTEM
                         |
                  Auth Service
                   Port: 5009
                         |
                  Express.js API
                         |
                  TypeScript
                         |
                   PostgreSQL
                    Database
                       auth
```

---

## Development Commands

| Command | Description |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `docker build -t ${{values.project_name}}-${{values.app_name}}-service:latest .` | Build Docker image |
| `docker logs -f ${{values.project_name}}-${{values.app_name}}` | View service logs |

---

## Security Notes

- Never commit `.env` files or database credentials to version control.
- Use strong passwords for production database users.
- Store production secrets using environment variables or a secrets manager.
- Avoid exposing PostgreSQL ports publicly unless required.
- Use HTTPS in production environments.

---

## License

This project is part of the **${{ values.project_name | capitalize }}** platform.
