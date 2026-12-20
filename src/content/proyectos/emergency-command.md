---
nombre: Emergency Command
version: 'prototype'
descripcion: A command center for coordinating incidents and resources
stack: [Python, FastAPI, PostgreSQL, PostGIS, TypeScript, React, Docker]
---

[Source code on GitHub](https://github.com/ulaxir/Emergency-comand)

> This is a demo. It uses fictional data and is not connected to any real emergency service.

## What it is

A web platform where a coordination center can follow active incidents on a map, see which resources are available and assign them.

## What it does

- **Incidents:** create, edit and close them, with validated status changes and a full history.
- **Overview:** key figures, active incidents and a map on a single screen.
- **Resource assignment:** candidates are sorted by estimated arrival time. The system informs, and a person decides.
- **Roles and organizations:** operators can see every resource, but only change those of their own organization.

## How it works

The backend is a REST API built with FastAPI. Permissions are checked there, not only in the interface. Locations are stored in PostgreSQL with PostGIS, and the React frontend draws them with MapLibre.

Arrival times are estimates based on distance and average speed, not on real road routes.

The backend and the frontend both have automated tests, and the whole project runs with Docker Compose.

## What's next

- Drawing incident perimeters directly on the map
- Real-time updates with WebSockets
- A simulator that generates incidents
