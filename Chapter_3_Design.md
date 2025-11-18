# CHAPTER 3: DESIGN

---

## 3.1 System Design

The system design for Herbal Harmony follows industry-standard architectural patterns and best practices to ensure scalability, maintainability, and optimal performance. This section provides a comprehensive overview of the architectural decisions and design principles that guide the implementation.

### 3.1.1 Architectural Overview

**Herbal Harmony** implements a **3-tier architecture** comprising:

1. **Presentation Layer (Client Tier)**
   - Responsible for user interface and user experience
   - Built with React.js for dynamic, component-based UI
   - Handles user interactions, form validations, and state management
   - Communicates with the business logic layer via RESTful API calls

2. **Business Logic Layer (Application Tier)**
   - Implements core application logic and business rules
   - Built with Node.js and Express.js framework
   - Handles authentication, authorization, and data processing
   - Exposes RESTful API endpoints for client consumption
   - Implements validation, error handling, and business workflows

3. **Data Layer (Database Tier)**
   - Manages persistent data storage and retrieval
   - Uses MongoDB for flexible NoSQL data storage
   - Handles CRUD operations through Mongoose ODM
   - Ensures data integrity and consistency

### Architectural Patterns

**1. Model-View-Controller (MVC) Pattern**

The backend follows MVC architecture:
- **Models**: Define data structures and database schemas (Mongoose models)
- **Views**: JSON responses sent to the client (REST API)
- **Controllers**: Handle business logic and coordinate between models and views

**2. Component-Based Architecture**

The frontend uses React's component-based architecture:
- Reusable UI components (Navbar, PlantCard, QuizQuestion, etc.)
- Container components for complex logic
- Presentational components for UI rendering
- Custom hooks for shared logic

**3. RESTful API Design**

Communication between frontend and backend follows REST principles:
- Resource-based URLs (e.g., `/plant/:id`, `/user/profile`)
- HTTP methods: GET (read), POST (create), PUT (update), DELETE (delete)
- Stateless server architecture using JWT tokens
- JSON data format for requests and responses

**4. Client-Server Model**

Clear separation between client and server:
- **Client**: Single-page application (SPA) running in browser
- **Server**: Backend API providing data and business logic
- Communication via HTTP/HTTPS protocol
- Independent deployment and scaling

### Key Design Decisions

**1. NoSQL Database (MongoDB)**
- **Rationale**: Flexible schema for diverse plant attributes, easy to add new fields
- **Benefits**: Horizontal scalability, JSON-like documents, natural fit with JavaScript
- **Trade-offs**: No strict relational integrity (managed at application level)

**2. JWT-Based Authentication**
- **Rationale**: Stateless authentication suitable for REST APIs
- **Benefits**: Scalable, no server-side session storage, works across distributed systems
- **Implementation**: Token stored in browser localStorage, sent in request headers

**3. Cloud-First Deployment**
- **Rationale**: Cost-effective, scalable, and managed infrastructure
- **Services**: MongoDB Atlas (database), Cloudinary (media), Vercel/Railway (hosting)
- **Benefits**: Automatic backups, global CDN, easy scaling

**4. Component Library Approach**
- **Rationale**: Modular, reusable UI elements for consistent design
- **Implementation**: Atomic design principles (atoms, molecules, organisms)
- **Benefits**: Faster development, easier maintenance, consistent UX

### System Architecture Diagram Description

**High-Level Architecture:**

```
┌─────────────────────────────────────────────────────────────┐
│                         USER DEVICES                         │
│  (Desktop Browsers, Mobile Browsers, Tablets)               │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTPS
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                   PRESENTATION LAYER                         │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          React.js Single Page Application            │  │
│  │                                                        │  │
│  │  Components: Navbar, PlantCard, Quiz, Profile        │  │
│  │  State Management: React Context/Hooks               │  │
│  │  Routing: React Router                               │  │
│  │  3D Rendering: Three.js                              │  │
│  │  Styling: TailwindCSS                                │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└────────────────────┬────────────────────────────────────────┘
                     │ REST API (JSON)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                  BUSINESS LOGIC LAYER                        │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Node.js + Express.js Server                 │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  Controllers (Business Logic)                    │ │  │
│  │  │  - PlantController                               │ │  │
│  │  │  - UserController                                │ │  │
│  │  │  - QuizController                                │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  Middleware                                      │ │  │
│  │  │  - Authentication (JWT)                          │ │  │
│  │  │  - Authorization (Role-based)                    │ │  │
│  │  │  - Validation (Zod)                              │ │  │
│  │  │  - Error Handling                                │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  Routes                                          │ │  │
│  │  │  - /plant/* (Plant operations)                   │ │  │
│  │  │  - /user/* (User operations)                     │ │  │
│  │  │  - /quiz/* (Quiz operations)                     │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────┬─────────────────────────────┬─────────────────────────┘
      │                             │
      │ Mongoose ODM                │ HTTP/API Calls
      ↓                             ↓
┌──────────────────┐     ┌──────────────────────────────────┐
│   DATA LAYER     │     │    EXTERNAL SERVICES             │
│                  │     │                                  │
│  MongoDB Atlas   │     │  ┌────────────────────────────┐ │
│  ┌────────────┐  │     │  │  Cloud Storage            │ │
│  │   Plants   │  │     │  │  (Cloudinary/AWS S3)      │ │
│  │   Users    │  │     │  │  - Plant Images           │ │
│  │   Quizzes  │  │     │  │  - 3D Models              │ │
│  │   Results  │  │     │  │  - Profile Pictures       │ │
│  └────────────┘  │     │  └────────────────────────────┘ │
│                  │     │                                  │
└──────────────────┘     │  ┌────────────────────────────┐ │
                         │  │  AI Service                │ │
                         │  │  (Plant.id API /           │ │
                         │  │   TensorFlow.js)           │ │
                         │  │  - Image Classification    │ │
                         │  └────────────────────────────┘ │
                         │                                  │
                         │  ┌────────────────────────────┐ │
                         │  │  VR Tour Platform          │ │
                         │  │  (Lapentor)                │ │
                         │  │  - 360° Garden Experience  │ │
                         │  └────────────────────────────┘ │
                         │                                  │
                         │  ┌────────────────────────────┐ │
                         │  │  AR Library                │ │
                         │  │  (Google Model Viewer)     │ │
                         │  │  - 3D Model AR Display     │ │
                         │  └────────────────────────────┘ │
                         └──────────────────────────────────┘
```

### Technology Stack Justification

**Frontend Technologies:**

- **React.js 18.x**: Industry-standard for building interactive UIs, large community support
- **Vite**: Fast build tool, hot module replacement for efficient development
- **TailwindCSS**: Utility-first CSS framework for rapid UI development
- **Three.js**: Powerful 3D rendering library for plant models
- **Axios**: Promise-based HTTP client for API communication
- **React Router**: Declarative routing for SPA navigation

**Backend Technologies:**

- **Node.js 16+**: JavaScript runtime for backend, enables full-stack JavaScript
- **Express.js**: Minimalist web framework, fast and flexible
- **Mongoose**: Elegant MongoDB object modeling, schema validation
- **JWT**: Secure, stateless authentication mechanism
- **Bcryptjs**: Industry-standard password hashing
- **Zod**: TypeScript-first schema validation

**Database:**

- **MongoDB Atlas**: Cloud-hosted NoSQL database, automatic backups and scaling

**External Services:**

- **Cloudinary/AWS S3**: Cloud storage for media files
- **Plant.id API**: Accurate plant identification from images
- **Lapentor**: 360° VR tour platform
- **Google Model Viewer**: AR visualization library

---

## 3.1.1 Entity-Relationship (E-R) Diagram

The E-R diagram represents the data model for the Herbal Harmony system, showing entities, their attributes, and relationships between them. This serves as the blueprint for database design.

### Entities and Attributes

**1. USER Entity**

Represents registered users of the system.

**Attributes:**
- `user_id` (Primary Key): Unique identifier for each user (ObjectId)
- `username`: Unique username for login (String, Unique, Required)
- `email`: User's email address (String, Unique, Required, Lowercase)
- `name`: Full name of the user (String, Required)
- `password`: Hashed password (String, Required, Min 6 characters)
- `profile_img`: URL to profile picture (String, Default: placeholder image)
- `role`: User role for access control (Enum: 'user', 'admin', Default: 'user')
- `created_at`: Account creation timestamp (Date, Auto)
- `updated_at`: Last update timestamp (Date, Auto)

**Constraints:**
- `username` must be unique
- `email` must be unique and valid format
- `password` must be hashed before storage
- `role` can only be 'user' or 'admin'

**2. PLANT Entity**

Represents medicinal plants in the database.

**Attributes:**
- `plant_id` (Primary Key): Unique identifier for each plant (ObjectId)
- `botanical_name`: Scientific/Latin name (String, Unique, Required)
- `common_names`: Common names (String, Required)
- `description`: Detailed plant description (Text, Required)
- `medicinal_uses`: Therapeutic uses and benefits (Text, Required)
- `parts_used`: Plant parts used medicinally (Array of Strings)
- `cultivation_methods`: Growing and cultivation details (Text, Required)
- `habitat`: Natural habitat description (String, Required)
- `geographical_availability`: Regions where plant grows (Array of Strings)
- `category`: AYUSH system classifications (Array of Strings, Required)
- `plantImage`: URL to plant image (String, Required)
- `threeDModel`: URL to 3D model file (String, Required)
- `created_at`: Entry creation timestamp (Date, Auto)
- `updated_at`: Last update timestamp (Date, Auto)

**Constraints:**
- `botanical_name` must be unique
- `category` must contain at least one AYUSH system
- Image and 3D model URLs must be valid

**3. BOOKMARK Entity**

Represents user's bookmarked plants (embedded in User document).

**Attributes:**
- `bookmark_id` (Primary Key): Unique bookmark identifier (ObjectId)
- `user_id` (Foreign Key): References USER entity (ObjectId)
- `plant_id` (Foreign Key): References PLANT entity (ObjectId)
- `created_at`: Bookmark creation timestamp (Date, Auto)

**Constraints:**
- Each user can bookmark a plant only once
- Cascade delete when user or plant is deleted

**4. NOTE Entity**

Represents personal notes on plants (embedded in User document).

**Attributes:**
- `note_id` (Primary Key): Unique note identifier (ObjectId)
- `user_id` (Foreign Key): References USER entity (ObjectId)
- `plant_id` (Foreign Key): References PLANT entity (ObjectId)
- `note_text`: User's note content (Text, Required)
- `created_at`: Note creation timestamp (Date, Auto)
- `updated_at`: Last update timestamp (Date, Auto)

**Constraints:**
- `note_text` cannot be empty
- Cascade delete when user or plant is deleted

**5. QUIZ Entity**

Represents quiz assessments.

**Attributes:**
- `quiz_id` (Primary Key): Unique quiz identifier (ObjectId)
- `title`: Quiz title (String, Required)
- `description`: Quiz description (Text)
- `difficulty`: Difficulty level (Enum: 'easy', 'medium', 'hard')
- `time_limit`: Time limit in minutes (Integer)
- `created_at`: Quiz creation timestamp (Date, Auto)
- `updated_at`: Last update timestamp (Date, Auto)

**Constraints:**
- `difficulty` must be one of: easy, medium, hard
- `time_limit` must be positive integer

**6. QUESTION Entity**

Represents quiz questions (embedded in Quiz document).

**Attributes:**
- `question_id` (Primary Key): Unique question identifier (ObjectId)
- `quiz_id` (Foreign Key): References QUIZ entity (ObjectId)
- `question_text`: Question content (Text, Required)
- `options`: Array of 4 answer options (Array of Strings, Required)
- `correct_answer`: Index of correct option (Integer 0-3, Required)
- `explanation`: Explanation of correct answer (Text)
- `points`: Points awarded for correct answer (Integer, Default: 1)

**Constraints:**
- `options` must contain exactly 4 elements
- `correct_answer` must be between 0 and 3
- `points` must be positive

**7. QUIZ_RESULT Entity**

Represents user's quiz attempt results.

**Attributes:**
- `result_id` (Primary Key): Unique result identifier (ObjectId)
- `user_id` (Foreign Key): References USER entity (ObjectId)
- `quiz_id` (Foreign Key): References QUIZ entity (ObjectId)
- `score`: Points scored (Integer, Required)
- `total_points`: Total possible points (Integer, Required)
- `answers`: Array of user's answers (Array of Objects)
  - `question_id`: Question reference (ObjectId)
  - `selected_answer`: User's selected option index (Integer)
  - `is_correct`: Whether answer was correct (Boolean)
- `time_taken`: Time taken in seconds (Integer)
- `completed_at`: Completion timestamp (Date, Auto)

**Constraints:**
- `score` cannot exceed `total_points`
- `time_taken` must be positive
- One user can take same quiz multiple times (history maintained)

### Relationships

**1. USER ↔ BOOKMARK (One-to-Many)**
- **Relationship Type**: One user can have many bookmarks
- **Cardinality**: 1:M
- **Implementation**: Bookmarks embedded in User document
- **Participation**: Optional (user may have zero bookmarks)
- **Description**: Users can bookmark multiple plants for quick access

**2. PLANT ↔ BOOKMARK (One-to-Many)**
- **Relationship Type**: One plant can be bookmarked by many users
- **Cardinality**: 1:M
- **Implementation**: Reference to plant_id in bookmark
- **Participation**: Optional (plant may have zero bookmarks)
- **Description**: Popular plants can be bookmarked by multiple users

**3. USER ↔ NOTE (One-to-Many)**
- **Relationship Type**: One user can have many notes
- **Cardinality**: 1:M
- **Implementation**: Notes embedded in User document
- **Participation**: Optional (user may have zero notes)
- **Description**: Users can add multiple notes to different plants

**4. PLANT ↔ NOTE (One-to-Many)**
- **Relationship Type**: One plant can have notes from many users
- **Cardinality**: 1:M
- **Implementation**: Reference to plant_id in note
- **Participation**: Optional (plant may have zero notes)
- **Description**: Multiple users can write notes about same plant

**5. QUIZ ↔ QUESTION (One-to-Many - Composition)**
- **Relationship Type**: One quiz contains many questions
- **Cardinality**: 1:M
- **Implementation**: Questions embedded in Quiz document
- **Participation**: Mandatory (quiz must have at least one question)
- **Description**: Questions cannot exist without parent quiz
- **Cascade**: Delete questions when quiz is deleted

**6. USER ↔ QUIZ_RESULT (One-to-Many)**
- **Relationship Type**: One user can have many quiz results
- **Cardinality**: 1:M
- **Implementation**: Separate QUIZ_RESULT collection with user_id reference
- **Participation**: Optional (user may not have taken any quiz)
- **Description**: Tracks user's quiz history and performance

**7. QUIZ ↔ QUIZ_RESULT (One-to-Many)**
- **Relationship Type**: One quiz can have many results from different users
- **Cardinality**: 1:M
- **Implementation**: Reference to quiz_id in QUIZ_RESULT
- **Participation**: Optional (quiz may not have been attempted yet)
- **Description**: Tracks all attempts of a quiz

### E-R Diagram Description

**Visual Representation:**

```
┌─────────────────────────────────────────┐
│               USER                      │
├─────────────────────────────────────────┤
│ PK: user_id (ObjectId)                  │
│     username (String, Unique)           │
│     email (String, Unique)              │
│     name (String)                       │
│     password (String, Hashed)           │
│     profile_img (String, URL)           │
│     role (Enum: user/admin)             │
│     created_at (Date)                   │
│     updated_at (Date)                   │
│                                         │
│ Embedded:                               │
│   bookmarks[] {                         │
│     plant_id (FK → PLANT)               │
│     created_at                          │
│   }                                     │
│   notes[] {                             │
│     plant_id (FK → PLANT)               │
│     note_text (Text)                    │
│     created_at, updated_at              │
│   }                                     │
└─────────────────────────────────────────┘
        │                      │
        │ 1:M                  │ 1:M
        ↓                      ↓
   (bookmarks)            (notes)
        │                      │
        ↓                      ↓
┌─────────────────────────────────────────┐
│               PLANT                     │
├─────────────────────────────────────────┤
│ PK: plant_id (ObjectId)                 │
│     botanical_name (String, Unique)     │
│     common_names (String)               │
│     description (Text)                  │
│     medicinal_uses (Text)               │
│     parts_used (Array<String>)          │
│     cultivation_methods (Text)          │
│     habitat (String)                    │
│     geographical_availability (Array)   │
│     category (Array<String>)            │
│     plantImage (String, URL)            │
│     threeDModel (String, URL)           │
│     created_at (Date)                   │
│     updated_at (Date)                   │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│               USER                      │  ─┐
└─────────────────────────────────────────┘   │
        │                                      │
        │ 1:M                                  │ 1:M
        ↓                                      │
┌─────────────────────────────────────────┐   │
│           QUIZ_RESULT                   │   │
├─────────────────────────────────────────┤   │
│ PK: result_id (ObjectId)                │   │
│ FK: user_id → USER                      │   │
│ FK: quiz_id → QUIZ                      │ ←─┘
│     score (Integer)                     │
│     total_points (Integer)              │
│     answers[] {                         │
│       question_id (ObjectId)            │
│       selected_answer (Integer)         │
│       is_correct (Boolean)              │
│     }                                   │
│     time_taken (Integer, seconds)       │
│     completed_at (Date)                 │
└─────────────────────────────────────────┘
                    ↑
                    │ M:1
                    │
┌─────────────────────────────────────────┐
│               QUIZ                      │
├─────────────────────────────────────────┤
│ PK: quiz_id (ObjectId)                  │
│     title (String)                      │
│     description (Text)                  │
│     difficulty (Enum)                   │
│     time_limit (Integer, minutes)       │
│     created_at (Date)                   │
│     updated_at (Date)                   │
│                                         │
│ Embedded:                               │
│   questions[] {                         │
│     question_id (ObjectId)              │
│     question_text (Text)                │
│     options (Array<String>[4])          │
│     correct_answer (Integer 0-3)        │
│     explanation (Text)                  │
│     points (Integer)                    │
│   }                                     │
└─────────────────────────────────────────┘
```

### Cardinality Summary

| Relationship | Entity A | Entity B | Cardinality | Type |
|-------------|----------|----------|-------------|------|
| User-Bookmark | USER | BOOKMARK | 1:M | Composition |
| Plant-Bookmark | PLANT | BOOKMARK | 1:M | Association |
| User-Note | USER | NOTE | 1:M | Composition |
| Plant-Note | PLANT | NOTE | 1:M | Association |
| Quiz-Question | QUIZ | QUESTION | 1:M | Composition |
| User-QuizResult | USER | QUIZ_RESULT | 1:M | Association |
| Quiz-QuizResult | QUIZ | QUIZ_RESULT | 1:M | Association |

### Data Integrity Rules

1. **Referential Integrity**: Foreign keys must reference existing records
2. **Domain Integrity**: Attributes must have valid data types and constraints
3. **Entity Integrity**: Primary keys must be unique and not null
4. **User-Defined Integrity**: Business rules enforced at application level

---

## 3.1.2 Data Flow Diagrams (DFDs)

Data Flow Diagrams represent how data moves through the Herbal Harmony system, showing processes, data stores, and external entities.

### DFD Level 0 (Context Diagram)

The context diagram provides the highest-level view of the system, showing it as a single process with external entities.

**External Entities:**
1. **User** (Guest/Registered/Admin): Interacts with the system
2. **Plant.id API**: External AI service for plant identification
3. **Cloud Storage**: External service for media storage

**Data Flows:**

**User → System:**
- Registration credentials (username, email, password, name)
- Login credentials (email, password)
- Plant search queries (name, keywords)
- Filter parameters (medicinal use, region, AYUSH type)
- Plant images for AI identification
- Quiz answers and submissions
- Bookmark and note requests
- Profile update information

**System → User:**
- Authentication tokens (JWT)
- Plant information (details, images, 3D models)
- Search and filter results
- AI identification results
- Quiz questions and scores
- User profile data (bookmarks, notes, quiz history)
- Success/error messages
- AR/VR content (3D models, virtual tour)

**Admin → System:**
- Admin login credentials
- New plant data (CRUD operations)
- Plant images and 3D models
- Quiz questions (create, edit, delete)
- Content management actions

**System → Admin:**
- Admin authentication tokens
- Plant management interface
- User statistics and analytics
- Success/error confirmations

**System → Plant.id API:**
- Plant image for identification
- API authentication credentials

**Plant.id API → System:**
- Identification results
- Confidence scores
- Multiple plant suggestions

**System → Cloud Storage:**
- Image files (upload)
- 3D model files (upload)
- Profile pictures (upload)

**Cloud Storage → System:**
- Media file URLs
- Upload confirmation

**Context Diagram Description:**

```
                  ┌──────────────────────┐
                  │                      │
                  │   USER               │
                  │  (Guest/Registered   │
                  │   /Admin)            │
                  │                      │
                  └───────┬──────────────┘
                          │
            ┌─────────────┼─────────────┐
            │             │             │
     [Queries]      [Credentials]  [Actions]
     [Images]       [Data Input]   [Updates]
            │             │             │
            ↓             ↓             ↓
   ┌────────────────────────────────────────────┐
   │                                            │
   │        HERBAL HARMONY SYSTEM               │
   │     (Virtual AYUSH Herbal Garden           │
   │      with AR/VR and AI Features)           │
   │                                            │
   └────────────────────────────────────────────┘
            │             │             │
     [Results]      [Information]  [Responses]
     [Content]      [Tokens]       [Status]
            │             │             │
            └─────────────┼─────────────┘
                          │
                          ↓
                  ┌──────────────────────┐
                  │                      │
                  │   USER               │
                  │  (Receives Output)   │
                  │                      │
                  └──────────────────────┘

External Services:

System ←→ Plant.id API
  [Image] → [Identification Results]

System ←→ Cloud Storage (Cloudinary/S3)
  [Media Files] → [URLs]

System ←→ Lapentor VR Platform
  [Embed Code] → [VR Tour Display]
```

---

### DFD Level 1 (Major Processes)

Level 1 DFD decomposes the main system into major subsystems/processes.

**Processes:**

**P1: User Management (Authentication & Profile)**
- **Inputs**: Registration data, login credentials, profile updates
- **Outputs**: JWT tokens, user profile information, success/error messages
- **Data Stores**: User Database
- **Description**: Handles user registration, authentication, and profile management

**P2: Authentication & Authorization**
- **Inputs**: JWT tokens, user role
- **Outputs**: Access granted/denied, user context
- **Data Stores**: User Database
- **Description**: Verifies user identity and checks permissions for protected resources

**P3: Plant Database Management**
- **Inputs**: Plant search queries, filter parameters, CRUD operations (admin)
- **Outputs**: Plant lists, plant details, success/error messages
- **Data Stores**: Plant Database, Cloud Storage
- **Description**: Manages plant information retrieval and administrative operations

**P4: Search & Filter Engine**
- **Inputs**: Search text, filter criteria (medicinal use, region, type)
- **Outputs**: Filtered plant results, result counts
- **Data Stores**: Plant Database
- **Description**: Processes search queries and applies filters to find relevant plants

**P5: 3D/AR/VR Module**
- **Inputs**: Plant ID, 3D model requests, AR session initialization
- **Outputs**: 3D model data, AR markers, VR tour content
- **Data Stores**: Plant Database, Cloud Storage
- **Description**: Handles 3D model loading, AR rendering, and VR tour display

**P6: AI Plant Identification**
- **Inputs**: Plant image (uploaded by user)
- **Outputs**: Identification results, confidence scores, plant suggestions
- **External Service**: Plant.id API
- **Data Stores**: Plant Database (for matching results)
- **Description**: Processes plant images and returns identification using AI

**P7: Quiz Module**
- **Inputs**: Quiz selection, user answers, quiz submissions
- **Outputs**: Quiz questions, scores, results, quiz history
- **Data Stores**: Quiz Database, Quiz Result Database
- **Description**: Manages quiz delivery, scoring, and result tracking

**P8: User Activity Management**
- **Inputs**: Bookmark requests, note submissions, note edits
- **Outputs**: Updated bookmarks list, notes list, success confirmations
- **Data Stores**: User Database (embedded bookmarks/notes), Plant Database (references)
- **Description**: Handles user's personalization features

**P9: Admin Panel**
- **Inputs**: Admin credentials, plant CRUD operations, quiz management, media uploads
- **Outputs**: Admin dashboard, management interfaces, analytics
- **Data Stores**: All databases, Cloud Storage
- **Description**: Provides administrative tools for content and user management

**Level 1 DFD Description:**

```
┌──────────┐
│  USER    │
└────┬─────┘
     │
     ├──[Registration/Login]──→ P1: User Management ──→ D1: User DB
     │                              │                       ↑
     │                              ↓                       │
     │                         [JWT Token]                  │
     │                              │                       │
     ├──[Search Query]──────────────┼──→ P4: Search Engine │
     │                              │         │             │
     │                              │         ↓             │
     │                              │    D2: Plant DB ←─────┤
     │                              │         ↑             │
     ├──[Filter Params]────────────→│         │             │
     │                                        │             │
     ├──[Plant Request]──────────→ P3: Plant Management    │
     │                                   │                  │
     │                                   ↓                  │
     │                         [Plant Details/List]         │
     │                                   │                  │
     ├──[Image Upload]──→ P6: AI Identification            │
     │                         │           │                │
     │                         │           ↓                │
     │                         │    External: Plant.id API  │
     │                         │           │                │
     │                         │     [AI Results]           │
     │                         │           │                │
     │                         └──→ [Match to Plant DB] ────┤
     │                                                       │
     ├──[Quiz Request]──→ P7: Quiz Module ──→ D3: Quiz DB  │
     │                         │                  D4: Results│
     │                         ↓                             │
     │                   [Questions/Scores]                 │
     │                                                       │
     ├──[Bookmark/Note]──→ P8: Activity Mgmt ───────────────┤
     │                         │                             │
     │                         ↓                             │
     │                   [Updated Lists]                     │
     │                                                       │
     │  [JWT Token]                                          │
     └──────┬──────→ P2: Auth & Authorization               │
            │                    │                           │
            │                    ↓                           │
            │              [Access Control]                  │
            │                    │                           │
            │                    ↓                           │
            └────────────[Validate Access]                   │
                                                             │
┌────────────┐                                               │
│   ADMIN    │                                               │
└─────┬──────┘                                               │
      │                                                      │
      └──[Admin Actions]──→ P9: Admin Panel ────────────────┘
                                   │
                                   ↓
                         D5: Cloud Storage
                              (Images/Models)
```

**Data Stores:**
- **D1**: User Database (users collection)
- **D2**: Plant Database (plants collection)
- **D3**: Quiz Database (quizzes collection)
- **D4**: Quiz Results Database (quiz_results collection)
- **D5**: Cloud Storage (Cloudinary/S3 for media files)

---

### DFD Level 2 (Plant Database Management - P3 Decomposition)

Level 2 DFD provides detailed breakdown of the Plant Database Management process.

**Sub-Processes:**

**P3.1: Add Plant**
- **Inputs**: New plant data (botanical name, common names, description, uses, images, etc.)
- **Process**: Validate data → Check uniqueness → Store in database → Upload media
- **Outputs**: Success confirmation, new plant ID
- **Data Stores**: Plant Database, Cloud Storage

**P3.2: Edit Plant**
- **Inputs**: Plant ID, updated plant data
- **Process**: Fetch existing plant → Validate updates → Update database → Update media if changed
- **Outputs**: Success confirmation, updated plant data
- **Data Stores**: Plant Database, Cloud Storage

**P3.3: Delete Plant**
- **Inputs**: Plant ID
- **Process**: Verify plant exists → Check dependencies (bookmarks, notes) → Delete from database → Remove media
- **Outputs**: Success confirmation
- **Data Stores**: Plant Database, User Database (to check bookmarks/notes), Cloud Storage

**P3.4: Retrieve Plant Details**
- **Inputs**: Plant ID
- **Process**: Query database by ID → Fetch plant data → Return information
- **Outputs**: Complete plant details (all attributes, image URLs, 3D model)
- **Data Stores**: Plant Database

**P3.5: List All Plants**
- **Inputs**: Pagination parameters (optional)
- **Process**: Query all plants → Sort (by date/name) → Paginate → Return list
- **Outputs**: Array of plant objects with basic information
- **Data Stores**: Plant Database

**Level 2 DFD for Plant Management:**

```
                        ┌──────────────┐
                        │    ADMIN     │
                        └──────┬───────┘
                               │
                 ┌─────────────┼─────────────┐
                 │             │             │
          [New Plant]    [Plant ID +    [Plant ID]
           [Data]         Updates]       [Delete]
                 │             │             │
                 ↓             ↓             ↓
            P3.1: Add     P3.2: Edit    P3.3: Delete
              Plant         Plant          Plant
                 │             │             │
     ┌───────────┤             │             ├───────────┐
     │           │             │             │           │
     │    [Validate Data]   [Fetch]      [Verify]       │
     │           │             │             │           │
     │           ↓             ↓             ↓           │
     │    [Check Unique] [Validate]  [Check Dependencies]│
     │           │             │             │           │
     │           ↓             ↓             ↓           │
     │     [Store Plant]  [Update DB]  [Delete Record]  │
     │           │             │             │           │
     └──────→ D2: Plant DB ←──┴─────────────┘           │
                 │                                       │
                 ↓                                       │
          [Upload Media]                          [Delete Media]
                 │                                       │
                 ↓                                       ↓
          D5: Cloud Storage ←──────────────────────────┘


                        ┌──────────────┐
                        │     USER     │
                        └──────┬───────┘
                               │
                 ┌─────────────┼─────────────┐
                 │             │             │
           [Plant ID]      [Request]     [Search/
            [Query]         [All]         Filter]
                 │             │             │
                 ↓             ↓             ↓
         P3.4: Retrieve  P3.5: List    P4: Search
          Plant Detail   All Plants      Engine
                 │             │             │
                 │             │             │
           [Query by ID]  [Query All]  [Apply Criteria]
                 │             │             │
                 ↓             ↓             ↓
              D2: Plant Database ←───────────┘
                 │             │
                 ↓             ↓
          [Plant Details] [Plant List]
                 │             │
                 ↓             ↓
            [Return Full] [Return Array]
            [Information] [with Pagination]
                 │             │
                 └─────┬───────┘
                       ↓
                  ┌──────────┐
                  │   USER   │
                  └──────────┘
```

**Process Descriptions:**

**P3.1: Add Plant - Detailed Steps:**
1. Receive plant data from admin form
2. Validate all required fields using Zod schema
3. Check if botanical_name is unique in database
4. If validation passes:
   - Upload plant image to Cloud Storage → get URL
   - Upload 3D model to Cloud Storage → get URL
   - Create plant document with all data including URLs
   - Insert into Plant Database
5. Return success with new plant_id or error message

**P3.2: Edit Plant - Detailed Steps:**
1. Receive plant_id and updated data
2. Query Plant Database to fetch existing plant
3. If plant exists:
   - Validate updated fields
   - Check if botanical_name change conflicts with existing plants
   - If media files changed:
     - Upload new files to Cloud Storage
     - Delete old files from Cloud Storage
   - Update plant document in database
4. Return success with updated data or error message

**P3.3: Delete Plant - Detailed Steps:**
1. Receive plant_id to delete
2. Query Plant Database to verify plant exists
3. Check User Database for dependencies:
   - Count bookmarks referencing this plant
   - Count notes referencing this plant
4. If dependencies exist, warn admin (optional: force delete)
5. If proceeding:
   - Delete plant record from Plant Database
   - Delete associated media from Cloud Storage
   - Remove references from User bookmarks/notes (cascade)
6. Return success confirmation or error

**P3.4: Retrieve Plant Detail - Detailed Steps:**
1. Receive plant_id from user request
2. Query Plant Database using plant_id
3. If found:
   - Fetch complete plant document
   - Include all attributes (botanical name, common names, images, 3D model, etc.)
4. Return plant details object or 404 error

**P3.5: List All Plants - Detailed Steps:**
1. Receive request for plant list (optional: pagination params)
2. Query Plant Database:
   - Fetch all plant documents
   - Sort by created_at (newest first) or name
   - Apply pagination (skip and limit)
3. Project only necessary fields (id, name, image, brief description)
4. Return array of plant objects with total count

---

## 3.2 Database Design

The database design for Herbal Harmony uses MongoDB, a NoSQL document database that provides flexibility, scalability, and natural alignment with JavaScript-based applications.

### Database Selection Rationale

**Why MongoDB?**

1. **Flexible Schema**: Easy to add new plant attributes without schema migrations
2. **Document Model**: Plants with varying attributes fit naturally in document structure
3. **Scalability**: Horizontal scaling support for growing plant database
4. **Performance**: Fast read operations for frequent plant queries
5. **JSON/BSON**: Native JSON support matches JavaScript frontend/backend
6. **Embedded Documents**: Bookmarks and notes can be embedded in user documents
7. **Rich Query Language**: Supports complex queries, text search, and aggregations

### Database Architecture

**Deployment**: MongoDB Atlas (Cloud-hosted)
- **Tier**: M0 (Free) for development, M10+ for production
- **Region**: Multi-region support for redundancy
- **Backup**: Automated daily backups with point-in-time recovery
- **Security**: Network isolation, encryption at rest and in transit

### Collection Schemas

**1. users Collection**

Stores user account information, bookmarks, and notes.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  
  user_info: {
    username: String (unique, required, min: 3),
    email: String (unique, required, lowercase, email format),
    name: String (required, min: 3),
    password: String (required, hashed with bcrypt, min: 6),
    profile_img: String (URL, default: placeholder URL),
    role: String (enum: ['user', 'admin'], default: 'user')
  },
  
  bookmarks: [
    {
      _id: ObjectId (auto-generated),
      plant_id: ObjectId (ref: 'Plant', required),
      created_at: Date (default: now)
    }
  ],
  
  notes: [
    {
      _id: ObjectId (auto-generated),
      plant_id: ObjectId (ref: 'Plant', required),
      note_text: String (required, min: 1),
      created_at: Date (default: now),
      updated_at: Date (default: now)
    }
  ],
  
  createdAt: Date (auto-generated by timestamps),
  updatedAt: Date (auto-generated by timestamps)
}
```

**Indexes:**
- `user_info.email`: Unique index for login lookups
- `user_info.username`: Unique index for username checks
- `bookmarks.plant_id`: Index for bookmark queries
- `notes.plant_id`: Index for note queries

**Sample Document:**
```javascript
{
  "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k1"),
  "user_info": {
    "username": "ayurveda_student",
    "email": "student@example.com",
    "name": "Rahul Sharma",
    "password": "$2a$10$ABC...XYZ", // bcrypt hashed
    "profile_img": "https://cloudinary.com/users/profile123.jpg",
    "role": "user"
  },
  "bookmarks": [
    {
      "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k2"),
      "plant_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k3"),
      "created_at": ISODate("2024-01-15T10:30:00Z")
    }
  ],
  "notes": [
    {
      "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k4"),
      "plant_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k3"),
      "note_text": "Used in treating digestive issues, especially for Pitta dosha",
      "created_at": ISODate("2024-01-15T11:00:00Z"),
      "updated_at": ISODate("2024-01-15T11:00:00Z")
    }
  ],
  "createdAt": ISODate("2024-01-10T08:00:00Z"),
  "updatedAt": ISODate("2024-01-15T11:00:00Z")
}
```

---

**2. plants Collection**

Stores comprehensive information about medicinal plants.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439012"),
  
  botanical_name: String (unique, required, indexed),
  common_names: String (required, text-indexed),
  description: String (required, text-indexed),
  medicinal_uses: String (required, text-indexed),
  parts_used: [String] (array of plant parts),
  cultivation_methods: String (required),
  habitat: String (required, indexed for filtering),
  geographical_availability: [String] (array of regions),
  category: [String] (array, AYUSH systems, indexed, required),
  plantImage: String (URL, required),
  threeDModel: String (URL .glb/.gltf, required),
  
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

**Indexes:**
- `botanical_name`: Unique index
- `common_names`: Text index for search
- `botanical_name`: Text index for search
- `medicinal_uses`: Text index for search
- `category`: Multi-key index for filtering by AYUSH system
- `habitat`: Index for region filtering
- Compound text index on: `{common_names: "text", botanical_name: "text", medicinal_uses: "text"}`

**Sample Document:**
```javascript
{
  "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k3"),
  "botanical_name": "Withania somnifera",
  "common_names": "Ashwagandha, Indian Ginseng, Winter Cherry",
  "description": "Ashwagandha is a small shrub with yellow flowers native to India and North Africa. The roots and berries are used for medicinal purposes. It's one of the most important herbs in Ayurveda.",
  "medicinal_uses": "Reduces stress and anxiety, improves brain function, boosts testosterone and fertility in men, increases muscle mass and strength, reduces inflammation, lowers blood sugar levels, improves heart health",
  "parts_used": ["Root", "Leaves", "Berries"],
  "cultivation_methods": "Grows in dry regions, requires well-drained soil, full sunlight. Propagated through seeds. Harvest roots after 150-180 days.",
  "habitat": "Native to dry regions of India, Middle East, and parts of Africa. Grows wild in India, especially in Madhya Pradesh, Punjab, Rajasthan, and Gujarat.",
  "geographical_availability": [
    "Madhya Pradesh", "Punjab", "Rajasthan", "Gujarat", 
    "Uttar Pradesh", "Himachal Pradesh"
  ],
  "category": ["Ayurveda", "Unani"],
  "plantImage": "https://cloudinary.com/plants/ashwagandha-main.jpg",
  "threeDModel": "https://cloudinary.com/models/ashwagandha.glb",
  "createdAt": ISODate("2024-01-05T09:00:00Z"),
  "updatedAt": ISODate("2024-01-10T14:30:00Z")
}
```

---

**3. quizzes Collection**

Stores quiz information with embedded questions.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439013"),
  
  title: String (required),
  description: String,
  difficulty: String (enum: ['easy', 'medium', 'hard'], required),
  time_limit: Number (minutes, optional),
  
  questions: [
    {
      _id: ObjectId (auto-generated),
      question_text: String (required),
      options: [String] (array of 4 options, required),
      correct_answer: Number (0-3, index of correct option, required),
      explanation: String (optional),
      points: Number (default: 1, positive integer)
    }
  ],
  
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

**Indexes:**
- `difficulty`: Index for filtering quizzes by difficulty
- `title`: Text index for quiz search

**Sample Document:**
```javascript
{
  "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k5"),
  "title": "Ayurvedic Herbs Basics",
  "description": "Test your knowledge of common Ayurvedic medicinal plants",
  "difficulty": "easy",
  "time_limit": 15,
  "questions": [
    {
      "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k6"),
      "question_text": "Which plant is known as 'Indian Ginseng'?",
      "options": [
        "Tulsi",
        "Ashwagandha",
        "Brahmi",
        "Neem"
      ],
      "correct_answer": 1,
      "explanation": "Ashwagandha (Withania somnifera) is commonly called Indian Ginseng due to its rejuvenating properties similar to Ginseng.",
      "points": 1
    },
    {
      "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k7"),
      "question_text": "Which part of the Turmeric plant is primarily used medicinally?",
      "options": [
        "Leaves",
        "Flowers",
        "Rhizome (underground stem)",
        "Seeds"
      ],
      "correct_answer": 2,
      "explanation": "The rhizome (underground stem) of turmeric is dried and powdered for medicinal and culinary use.",
      "points": 1
    }
  ],
  "createdAt": ISODate("2024-01-08T12:00:00Z"),
  "updatedAt": ISODate("2024-01-08T12:00:00Z")
}
```

---

**4. quiz_results Collection**

Stores individual quiz attempt results.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439014"),
  
  user_id: ObjectId (ref: 'User', required, indexed),
  quiz_id: ObjectId (ref: 'Quiz', required, indexed),
  
  score: Number (points earned, required),
  total_points: Number (maximum possible points, required),
  percentage: Number (calculated: (score/total_points)*100),
  
  answers: [
    {
      question_id: ObjectId (reference to question within quiz),
      selected_answer: Number (0-3, user's selected option),
      is_correct: Boolean (whether answer was correct)
    }
  ],
  
  time_taken: Number (seconds, required),
  completed_at: Date (default: now, required)
}
```

**Indexes:**
- `user_id`: Index for user's quiz history queries
- `quiz_id`: Index for quiz analytics
- Compound index: `{user_id: 1, completed_at: -1}` for user history sorted by date
- Compound index: `{quiz_id: 1, score: -1}` for leaderboards

**Sample Document:**
```javascript
{
  "_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k8"),
  "user_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k1"),
  "quiz_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k5"),
  "score": 8,
  "total_points": 10,
  "percentage": 80,
  "answers": [
    {
      "question_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k6"),
      "selected_answer": 1,
      "is_correct": true
    },
    {
      "question_id": ObjectId("64a1b2c3d4e5f6g7h8i9j0k7"),
      "selected_answer": 2,
      "is_correct": true
    }
    // ... more answers
  ],
  "time_taken": 720, // 12 minutes
  "completed_at": ISODate("2024-01-16T14:30:00Z")
}
```

---

### Mongoose Schema Definitions

**User Schema (Mongoose):**

```javascript
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  user_info: {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      minlength: [3, 'Username must be at least 3 characters'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      minlength: [3, 'Name must be at least 3 characters'],
      trim: true
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters']
    },
    profile_img: {
      type: String,
      default: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png'
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    }
  },
  
  bookmarks: [
    {
      plant_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plant',
        required: true
      },
      created_at: {
        type: Date,
        default: Date.now
      }
    }
  ],
  
  notes: [
    {
      plant_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plant',
        required: true
      },
      note_text: {
        type: String,
        required: [true, 'Note text cannot be empty'],
        trim: true
      },
      created_at: {
        type: Date,
        default: Date.now
      },
      updated_at: {
        type: Date,
        default: Date.now
      }
    }
  ]
}, {
  timestamps: true
});

// Indexes
UserSchema.index({ 'user_info.email': 1 }, { unique: true });
UserSchema.index({ 'user_info.username': 1 }, { unique: true });
UserSchema.index({ 'bookmarks.plant_id': 1 });

module.exports = mongoose.model('User', UserSchema);
```

**Plant Schema (Mongoose):**

```javascript
const mongoose = require('mongoose');

const PlantSchema = new mongoose.Schema({
  botanical_name: {
    type: String,
    required: [true, 'Botanical name is required'],
    unique: true,
    trim: true
  },
  common_names: {
    type: String,
    required: [true, 'Common names are required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  medicinal_uses: {
    type: String,
    required: [true, 'Medicinal uses are required']
  },
  parts_used: [{
    type: String,
    trim: true
  }],
  cultivation_methods: {
    type: String,
    required: [true, 'Cultivation methods are required']
  },
  habitat: {
    type: String,
    required: [true, 'Habitat is required'],
    trim: true
  },
  geographical_availability: [{
    type: String,
    trim: true
  }],
  category: [{
    type: String,
    required: true,
    enum: ['Ayurveda', 'Yoga & Naturopathy', 'Unani', 'Siddha', 'Homeopathy']
  }],
  plantImage: {
    type: String,
    required: [true, 'Plant image is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Must be a valid URL'
    }
  },
  threeDModel: {
    type: String,
    required: [true, '3D model is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+\.(glb|gltf)$/.test(v);
      },
      message: 'Must be a valid .glb or .gltf URL'
    }
  }
}, {
  timestamps: true
});

// Indexes
PlantSchema.index({ botanical_name: 1 }, { unique: true });
PlantSchema.index({ 
  common_names: 'text', 
  botanical_name: 'text', 
  medicinal_uses: 'text' 
});
PlantSchema.index({ category: 1 });
PlantSchema.index({ habitat: 1 });

module.exports = mongoose.model('Plant', PlantSchema);
```

### Database Operations

**Common Query Examples:**

1. **Find Plant by Name (Search):**
```javascript
const plants = await Plant.find({
  $text: { $search: searchQuery }
}).limit(20);
```

2. **Filter Plants:**
```javascript
const plants = await Plant.find({
  category: { $in: ['Ayurveda'] },
  habitat: { $regex: region, $options: 'i' }
});
```

3. **Get User with Populated Bookmarks:**
```javascript
const user = await User.findById(userId)
  .populate('bookmarks.plant_id', 'botanical_name common_names plantImage');
```

4. **Calculate Quiz Score:**
```javascript
const result = await QuizResult.aggregate([
  { $match: { user_id: userId } },
  { $group: { 
      _id: '$user_id', 
      avgScore: { $avg: '$percentage' },
      totalQuizzes: { $sum: 1 }
  }}
]);
```

---

*End of Chapter 3*

**Total Pages: Approximately 10-12 pages when formatted**

