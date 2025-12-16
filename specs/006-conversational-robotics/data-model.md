# Data Model: Conversational Robotics and Textbook Platform

## Entities

### 1. User

Represents a user of the textbook platform.

| Field | Type | Description |
|---|---|---|
| id | Integer | Primary Key |
| username | String | Unique username |
| password_hash | String | Hashed password |
| progress | JSON | JSON object to track progress through the textbook |
| bookmarks | JSON | JSON object to store bookmarks |

### 2. Chapter

Represents a chapter in the textbook.

| Field | Type | Description |
|---|---|---|
| id | Integer | Primary Key |
| module_num | Integer | The module number (1-6) |
| title | String | The chapter title |
| content | Text | The chapter content in Markdown |

### 3. ChatHistory

Represents a single turn in a conversation with the RAG chatbot.

| Field | Type | Description |
|---|---|---|
| id | Integer | Primary Key |
| user_id | Integer | Foreign Key to User |
| query | Text | The user's query |
| response | Text | The chatbot's response |
| timestamp | DateTime | The time of the conversation turn |
