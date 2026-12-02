# JobSaga Architecture

## Overview

JobSaga is a job discovery and application tracking platform.

The system collects job listings from permitted sources, normalizes
them into a consistent format, stores them, and allows users to
search, save, and track applications.

## Main Components

### Web Application

- Built with Next.js and TypeScript
- Provides job search, filtering, saved jobs, and application tracking
- Communicates with the backend API

### Backend API

- Built with Node.js, Fastify, and TypeScript
- Handles requests, validation, authentication, and business rules
- Reads and updates data in PostgreSQL

### Background Worker

- Runs separately from the API
- Collects and processes job listings
- Uses Redis and BullMQ for background job queues

### Source Adapters

- Each adapter handles one job source
- Fetches listings only through permitted access methods
- Converts source-specific data into a common job format

### Database

- PostgreSQL stores users, job listings, preferences,
  saved jobs, and ingestion history

## High-Level Data Flow

1. A permitted source provides job listing data.
2. A source adapter fetches and parses the data.
3. The worker normalizes and validates the listings.
4. Duplicate listings are identified.
5. Valid jobs are stored in PostgreSQL.
6. The API provides job data to the web application.
7. Users can search, save, and track applications.

## Architecture Decisions

- Use a modular monolith rather than microservices.
- Run the API and worker as separate processes.
- Use PostgreSQL with explicit SQL initially.
- Use Redis and BullMQ for background processing.
- Use source adapters to keep each source isolated.
- Verify source access terms and permissions before implementing
  an adapter.

## Current Status

Architecture planned. Implementation has not started.
