# Quickstart: Conversational Robotics Platform

## Prerequisites

- Python 3.9+
- Node.js 16+
- Docker

## Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```
2.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate
    ```
3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
4.  **Run the backend server:**
    ```bash
    uvicorn main:app --reload
    ```

## Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the frontend server:**
    ```bash
    npm run dev
    ```

## Running the RAG Chatbot

1.  **Download the textbook content.**
2.  **Run the script to populate the ChromaDB vector store:**
    ```bash
    python scripts/populate_db.py
    ```
3.  **The chatbot will be available at the `/chat` endpoint.**
