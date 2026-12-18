# Cloud Native Application Delivery

A cloud-native application delivery project demonstrating Flask application development, Docker containerization, automated CI/CD using GitHub Actions, and Docker image publishing to GitHub Container Registry (GHCR).

## Project Overview

This project demonstrates how to package a Python Flask application into a Docker container and automate its validation, image building, and publishing through a CI/CD pipeline.

The application includes a web dashboard and a health-check endpoint to verify application availability.

## Architecture

Developer → GitHub Repository → GitHub Actions → Automated Testing → Docker Image Build → GitHub Container Registry (GHCR)

**Azure Container Apps deployment is planned as the next phase.**

## Technologies Used

- Python 3.12
- Flask
- Docker
- Gunicorn
- Git & GitHub
- GitHub Actions
- GitHub Container Registry (GHCR)
- Microsoft Azure (planned deployment)

## Project Structure

```text
cloud-native-delivery/
│
├── app/
│   └── app.py
│
├── images/
│   └── Project screenshots
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── Dockerfile
├── .dockerignore
├── .gitignore
├── requirements.txt
└── README.md
```

## Application Features

- Flask-based web application.
- Main dashboard accessible through `/`.
- Health-check endpoint available at `/health`.
- JSON response for application health status.
- Gunicorn used as the production application server.
- Docker container runs using a non-root user.

## Docker Implementation

The application is containerized using Docker.

The Dockerfile:

- Uses Python 3.12 slim as the base image.
- Installs application dependencies.
- Copies application files into the image.
- Creates a non-root user.
- Runs the application using Gunicorn.
- Exposes port 5000.

### Build Docker Image

```bash
docker build -t cloud-native-delivery:v1 .
```

### Run Docker Container

```bash
docker run -d --name cloud-native-delivery -p 5001:5000 cloud-native-delivery:v1
```

### Verify Application

Open the following URLs:

- Dashboard: http://localhost:5001/
- Health Check: http://localhost:5001/health

### View Container Logs

```bash
docker logs cloud-native-delivery
```

## CI/CD Pipeline – GitHub Actions

GitHub Actions automates the application delivery workflow whenever code is pushed to the main branch.

The workflow performs:

1. Checks out the source code.
2. Validates the application.
3. Builds the Docker image.
4. Runs the container for smoke testing.
5. Verifies the application endpoints.
6. Displays container logs.
7. Authenticates with GitHub Container Registry.
8. Publishes Docker images to GHCR.

## Docker Image – GHCR

The Docker image is published to GitHub Container Registry.

**Image:**

```text
ghcr.io/shereen0128/cloud-native-delivery:latest
```

The image is also tagged using the Git commit SHA to maintain version tracking.

### Pull the Image

```bash
docker pull ghcr.io/shereen0128/cloud-native-delivery:latest
```

## Security Practices

- GitHub Actions uses the built-in `GITHUB_TOKEN` for GHCR authentication.
- No credentials are hardcoded in the application.
- Docker container runs as a non-root user.
- `.dockerignore` excludes unnecessary files and sensitive local environment files from the Docker build context.

## Current Project Status

| Component | Status |
|---|---|
| Flask Application | Completed |
| Dockerfile & Containerization | Completed |
| Local Container Testing | Completed |
| GitHub Actions CI/CD | Completed |
| GHCR Image Publishing | Completed |
| Azure Container Apps Deployment | Pending |
| Public Cloud URL Verification | Pending |

## Future Improvements

- Deploy the containerized application to Azure Container Apps.
- Configure external HTTP ingress.
- Automate cloud deployment through GitHub Actions.
- Verify application health and monitor cloud logs.
- Implement deployment rollback.

## Author

**Shereen Hasnain**

GitHub: https://github.com/Shereen0128

---

*This project is part of my hands-on learning journey in DevOps and Cloud Native Application Delivery.*