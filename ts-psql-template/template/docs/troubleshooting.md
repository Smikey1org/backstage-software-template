
# Troubleshooting

## Overview

This guide covers common development and deployment problems involving the ${{ values.project_name | capitalize }} ${{ values.app_name | capitalize }} Service.

## PostgreSQL Connection Failure

**Symptoms**

The application cannot establish a database connection.

**Possible causes**

- Incorrect DB_HOST.
- Incorrect database credentials.
- PostgreSQL is not running.
- Database does not exist.
- PostgreSQL is not accessible over the network.

**Troubleshooting**

Check PostgreSQL:

```bash
docker ps
```

Check network configuration:

```bash
docker network inspect ${{values.project_name}}-network
```

Check environment variables:

```bash
docker inspect ${{values.project_name}}-${{values.app_name}}
```

Avoid sharing the output of Docker inspection commands publicly because it may contain sensitive environment variables.

## Port Already in Use

**Symptoms**

The service cannot bind to port 5001.

**Troubleshooting**

On macOS:

```bash
lsof -i :5001
```

Identify the process using the port and stop it if appropriate.

## Container Not Running

Check container status:

```bash
docker ps -a
```

Inspect container logs:

```bash
docker logs ${{values.project_name}}-${{values.app_name}}
```

Inspect container configuration:

```bash
docker inspect ${{values.project_name}}-${{values.app_name}}
```

## Service Not Responding

Test the endpoint:

```bash
curl -i http://localhost:5009
```

Check:

- Application startup logs.
- Container status.
- Port mappings.
- Network connectivity.
- Application listening address.

## Kubernetes Pod Issues

Check Pods:

```bash
kubectl get pods -n ${{values.project_name}}
```

Describe the Pod:

```bash
kubectl describe pod <pod-name> -n ${{values.project_name}}
```

View logs:

```bash
kubectl logs <pod-name> -n ${{values.project_name}}
```

Check previous container logs if the container restarted:

```bash
kubectl logs <pod-name> -n ${{values.project_name}} --previous
```

## Image Pull Issues

Check the Pod events:

```bash
kubectl describe pod <pod-name> -n ${{values.project_name}}
```

Common causes include:

- Incorrect image repository.
- Incorrect image tag.
- Registry authentication problems.
- Image architecture incompatibility.

## Security Troubleshooting

Never expose:

- Database passwords.
- Production environment files.
- Authentication secrets.
- Access tokens.

Rotate credentials if they are accidentally exposed.

## Getting Support

When reporting an issue, include:

- Service version or image tag.
- Deployment environment.
- Relevant application logs.
- Kubernetes events, if applicable.
- Steps to reproduce the problem.

Remove credentials and other sensitive information before sharing diagnostic output.
