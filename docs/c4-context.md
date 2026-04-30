# C4 Context Documentation - Web Application

This document provides the high-level system context for the **EcoSmart EDU Web Application**, focusing on its interaction with users and external systems.

## System Overview
- **Short Description**: A responsive web platform for gamified environmental education.
- **Long Description**: The web application allows students to access environmental lessons, interactive biomes, and data exploration tools from any browser. It bridges the gap between scientific data and classroom learning through AI-powered insights and a modern, animated interface.

## Personas

### 1. Web Learner (Student)
- **Type**: Human User
- **Description**: Users accessing the educational dashboard via a web browser (desktop or mobile).
- **Goals**: Complete environmental lessons, earn XP, and analyze real-world environmental data.
- **Key Features Used**: Biome Modules, Learning Lessons, Quiz Center, Data Explorer.

### 2. Gemini AI
- **Type**: External System / Intelligent Assistant
- **Description**: Google's Generative AI model used to provide personalized educational content and motivational feedback.

## External Systems

### 1. World Bank Data (CSV Datasets)
- **Description**: Historical global environmental indicators stored locally in the backend for processing and analysis.

### 2. Smart Edu Database (PostgreSQL)
- **Description**: The central repository (hosted on Aiven) for user profiles, progress tracking, and educational content.

## System Context Diagram

```mermaid
C4Context
    title System Context Diagram for EcoSmart EDU Web App

    Person(user, "Web Learner", "Accesses the dashboard via browser to study environmental science.")
    
    System(web_app, "EcoSmart EDU Web App", "The central web platform for lessons, quizzes, and data analysis.")
    
    System_Ext(datasets, "Local CSV Datasets", "Provides historical global environmental data.")
    System_Ext(gemini_api, "Gemini AI", "Provides AI-powered learning insights.")
    System_Ext(db, "PostgreSQL DB", "Stores all user progress and content.")

    Rel(user, web_app, "Uses", "HTTPS/Browser")
    Rel(web_app, datasets, "Reads Data", "FileSystem/CSV")
    Rel(web_app, gemini_api, "Requests Insights", "HTTPS/JSON")
    Rel(web_app, db, "Persists State", "TCP/SQL")
```
