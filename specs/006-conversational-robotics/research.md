# Research: Conversational Robotics Teaching Plan

## Urdu Translation Library/API

**Decision**: Use the Google Translate API.

**Rationale**: It provides a free tier, is easy to integrate, and supports a wide range of languages, including Urdu. The quality is generally sufficient for this project's needs.

**Alternatives considered**:
- **Hugging Face Transformers**: More complex to set up and may require a dedicated model, but offers more control.
- **Custom Model**: Too time-consuming for this project.

## Database for User Data and Personalization

**Decision**: Use a simple SQLite database with SQLAlchemy ORM.

**Rationale**: For the scope of this project, a full-fledged PostgreSQL or MySQL database is overkill. SQLite is file-based, easy to set up, and well-supported by Python. SQLAlchemy will provide a nice abstraction layer.

**Alternatives considered**:
- **PostgreSQL**: More powerful, but requires a separate server and more configuration.
- **MongoDB**: A NoSQL option, but a relational database is a better fit for the user data we need to store.

## Performance Goals, Constraints, and Scope

### RAG Chatbot

- **Performance Goals**:
  - p95 latency for chatbot responses: < 3 seconds.
  - Throughput: 10 concurrent users.
- **Constraints**:
  - The chatbot should only use information from the textbook.
  - The chatbot should not store any personally identifiable information.
- **Scope**:
  - The chatbot will answer questions about the content of the 6 modules.
  - The chatbot will not have a memory of past conversations.

### Web Application

- **Performance Goals**:
  - Page load time: < 2 seconds.
  - API response time: < 500ms.
- **Constraints**:
  - The web application will be a single-page application (SPA).
  - The web application will be responsive and work on mobile devices.
- **Scope**:
  - The web application will provide access to the textbook content, the RAG chatbot, and personalization features.
  - Personalization will be limited to bookmarking sections and tracking progress.
