# Cloud Native Application Delivery

A hands-on DevOps project demonstrating Flask application development, Docker containerization, automated CI/CD using GitHub Actions, and Docker image publishing to GitHub Container Registry (GHCR).

## Project Overview

This project demonstrates how to package a Python Flask application into a Docker container and automate its validation, image building, testing, and publishing through a CI/CD pipeline.

The application includes a web dashboard and a health-check endpoint to verify application availability.

## Architecture

Developer → GitHub Repository → GitHub Actions → Application Validation → Docker Image Build → Container Testing → GitHub Container Registry (GHCR)

## Technologies Used

- Python 3.12
- Flask
- Gunicorn
- Docker
- Git & GitHub
- GitHub Actions
- GitHub Container Registry (GHCR)
- Microsoft Azure

## Project Structure

```text
cloud-native-delivery/
│
├── app/
│   └── app.py
│
├── images/
│   ├── Dashboard.PNG
│   ├── Docker image.PNG
│   ├── Health Endpoint.PNG
│   ├── Running container.PNG
│   ├── Submission.PNG
│   ├── containers-logs.PNG
│   ├── gunicorn-container-logs.PNG
│   └── Github-action-success.PNG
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
- Main dashboard available at `/`.
- Health-check endpoint available at `/health`.
- JSON response indicating application health.
- Gunicorn used as the application server.
- Docker container configured to run as a non-root user.

## Docker Containerization

The application was containerized using Docker.

The Dockerfile includes:

- Python 3.12 slim as the base image.
- Installation of application dependencies.
- Application files copied into the image.
- Dedicated non-root user.
- Gunicorn configuration.
- Port 5000 exposed for application traffic.

### Build Docker Image

```bash
docker build -t cloud-native-delivery:v1 .
```

### Run Docker Container

```bash
docker run -d --name cloud-native-delivery -p 5001:5000 cloud-native-delivery:v1
```

### Access Application

- Dashboard: [http://localhost:5001/](http://localhost:5001/)
- Health Check: [http://localhost:5001/health](http://localhost:5001/health)

### View Container Logs

```bash
docker logs cloud-native-delivery
```

## CI/CD Automation – GitHub Actions

GitHub Actions automates the application validation and Docker image publishing process whenever code is pushed to the main branch.

### Pipeline Workflow

1. Checks out the source code.
2. Validates the application.
3. Builds the Docker image.
4. Runs the container for smoke testing.
5. Verifies the application endpoints.
6. Displays container logs.
7. Authenticates with GitHub Container Registry.
8. Pushes Docker images to GHCR.

Docker images are tagged using the Git commit SHA for version tracking, along with a `latest` tag.

## GitHub Container Registry (GHCR)

The Docker image is published to GitHub Container Registry.

**Published Image:**

```text
ghcr.io/shereen0128/cloud-native-delivery:latest
```

### Pull Docker Image

```bash
docker pull ghcr.io/shereen0128/cloud-native-delivery:latest
```

## Security Practices

- Used GitHub Actions `GITHUB_TOKEN` for GHCR authentication.
- Avoided hardcoding credentials in the application.
- Configured the Docker container to run as a non-root user.
- Used `.dockerignore` to exclude unnecessary files and local environment data.
- Used commit SHA tags for image version tracking.

## Azure Resource Management

Azure was explored as the target cloud platform for the next phase of application delivery.

The project included:

- Creating a dedicated Azure Resource Group.
- Exploring Azure Container Apps configuration.
- Configuring the container image source using the public GHCR image.
- Reviewing container resources and HTTP ingress settings.
- Cleaning up the temporary Azure Resource Group and associated resources after the review.

## Project Screenshots

Screenshots demonstrating the application, Docker image, running container, health endpoint, logs, and successful GitHub Actions workflow are available in the `images/` directory.

## Project Status

| Component                      | Status    |
| ------------------------------ | --------- |
| Flask Application              | Completed |
| Dockerfile                     | Completed |
| Docker Image Build             | Completed |
| Local Container Testing        | Completed |
| Health Endpoint Verification   | Completed |
| Container Logs Inspection      | Completed |
| GitHub Actions Workflow        | Completed |
| GHCR Image Publishing          | Completed |
| Azure Resource Group Setup     | Completed |
| Azure Deployment Configuration | Completed |
| Azure Resource Cleanup         | Completed |

## Key Learnings

- Building and containerizing Flask applications.
- Writing Dockerfiles and managing Docker containers.
- Testing application endpoints inside containers.
- Creating automated CI/CD workflows with GitHub Actions.
- Publishing Docker images to GHCR.
- Using commit-based image tags for version tracking.
- Applying basic container security practices.
- Exploring cloud resource configuration and cleanup in Azure.

## Author

**Shereen Hasnain**

GitHub: [Shereen0128](https://github.com/Shereen0128)

---

*Built as a hands-on DevOps project focused on containerization, CI/CD automation, and cloud-native application delivery.*
