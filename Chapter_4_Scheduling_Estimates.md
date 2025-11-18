# CHAPTER 4: SCHEDULING AND ESTIMATES

---

## 4.1 Project Timeline and Methodology

The Herbal Harmony project follows an **18-week development timeline** divided into strategic phases, utilizing **Agile/Scrum methodology** to ensure iterative progress, continuous feedback, and flexible adaptation to challenges.

### 4.1.1 Development Methodology: Agile/Scrum

**Methodology Rationale:**
- **Iterative Development**: Build features incrementally with regular reviews
- **Flexibility**: Adapt to changing requirements or technical challenges
- **Continuous Integration**: Frequent code merges prevent integration issues
- **Team Collaboration**: Daily standups ensure alignment and early problem detection
- **Working Software**: Deliver functional modules regularly rather than waiting for completion

**Scrum Framework Details:**

**Sprint Structure:**
- **Sprint Duration**: 2 weeks (bi-weekly sprints)
- **Total Sprints**: 8 sprints over 18 weeks (with 2 weeks buffer)
- **Sprint Planning**: First day of each sprint (2-3 hours)
- **Daily Standup**: 15 minutes every morning
  - What did you do yesterday?
  - What will you do today?
  - Any blockers or challenges?
- **Sprint Review**: Last day of sprint (1-2 hours)
  - Demo completed features to stakeholders
  - Gather feedback
- **Sprint Retrospective**: After sprint review (1 hour)
  - What went well?
  - What could be improved?
  - Action items for next sprint

**Team Roles:**
- **Product Owner**: Team Lead / Faculty Guide (defines requirements, prioritizes backlog)
- **Scrum Master**: Rotating role among team members (facilitates meetings, removes blockers)
- **Development Team**: All 6 members (cross-functional, self-organizing)

**Tools:**
- **Version Control**: Git + GitHub for code repository
- **Project Management**: Trello/Jira for task tracking
- **Communication**: Slack/WhatsApp for daily coordination
- **Documentation**: Google Docs, Markdown files in repository
- **CI/CD**: GitHub Actions for automated testing (optional)

---

## 4.2 Phase-wise Project Breakdown

### PHASE 1: Planning & Requirement Analysis (2 weeks)
**Duration:** Week 1-2
**Team Involvement:** All 6 members
**Sprint:** Initial Planning Sprint

**Objectives:**
- Finalize project scope and feature list
- Create detailed requirement specifications
- Design system architecture
- Setup development environment

**Tasks:**

1. **Requirements Gathering** (Week 1)
   - Analyze project requirements from stakeholders
   - Create user stories for each feature
   - Define acceptance criteria
   - Prioritize features (Must-have, Should-have, Could-have)
   - **Deliverable**: Software Requirements Specification (SRS) document

2. **System Design** (Week 1-2)
   - Design system architecture (3-tier model)
   - Create Entity-Relationship diagrams
   - Design Data Flow Diagrams (Level 0, 1, 2)
   - Define API endpoints and data models
   - **Deliverable**: System Design Document

3. **UI/UX Design** (Week 2)
   - Create wireframes for key pages (Home, Plant Detail, Admin Panel)
   - Design mockups in Figma
   - Define color scheme and typography (herbal/nature theme)
   - Create component library structure
   - **Deliverable**: UI/UX Design Files

4. **Technology Stack Finalization** (Week 1)
   - Evaluate and confirm technology choices
   - Research libraries and frameworks
   - Create project structure templates
   - **Deliverable**: Technology Stack Document

5. **Project Planning** (Week 2)
   - Create detailed project timeline with milestones
   - Assign roles and responsibilities
   - Define work distribution among team members
   - Setup communication protocols
   - **Deliverable**: Project Plan and Schedule

**Team Allocation:**
- **Member 1 (Team Lead)**: Overall coordination, requirement documentation
- **Member 2, 5 (Backend)**: System architecture, database design
- **Member 3, 4 (Frontend)**: UI/UX design, wireframes
- **Member 6 (Data Science)**: Research AI/ML approaches, data requirements

**Estimated Effort:** 80 person-hours
- Requirements: 20 hours
- System Design: 30 hours
- UI/UX Design: 20 hours
- Planning: 10 hours

**Deliverables:**
- ✅ SRS Document
- ✅ System Design Document (ER diagrams, DFDs)
- ✅ UI/UX Wireframes and Mockups
- ✅ Technology Stack Document
- ✅ Project Timeline and Work Distribution

---

### PHASE 2: Environment Setup & Foundation (1 week)
**Duration:** Week 3
**Team Involvement:** All 6 members
**Sprint:** Setup Sprint

**Objectives:**
- Setup development environments for all team members
- Initialize project repositories
- Create basic project structure
- Establish development workflows

**Tasks:**

1. **Development Environment Setup** (Day 1-2)
   - Install Node.js, npm, MongoDB locally
   - Setup code editors (VS Code with extensions)
   - Install Git and configure accounts
   - Setup Postman for API testing

2. **Project Initialization** (Day 2-3)
   - Create GitHub repository with .gitignore
   - Initialize React project with Vite
   - Initialize Express.js backend project
   - Setup MongoDB Atlas account and create cluster
   - Configure environment variables (.env files)

3. **Project Structure** (Day 3-4)
   - Create folder structure for frontend (components, pages, context)
   - Create folder structure for backend (controllers, models, routes, middleware)
   - Setup TailwindCSS configuration
   - Setup ESLint and Prettier for code formatting

4. **Dependency Installation** (Day 4-5)
   - Install frontend dependencies (react, react-router-dom, axios, tailwind, three.js)
   - Install backend dependencies (express, mongoose, bcryptjs, jsonwebtoken, zod, cors)
   - Test basic app startup (frontend and backend)

5. **Basic Template Setup** (Day 5)
   - Create basic Navbar and Footer components
   - Setup routing structure
   - Create basic Express server with test route
   - Test MongoDB connection

**Team Allocation:**
- **All Members**: Individual environment setup (Day 1)
- **Members 1, 4**: Frontend initialization
- **Members 2, 5**: Backend initialization
- **Member 3**: Database setup and configuration
- **Member 6**: Research Plant.id API, create test account

**Estimated Effort:** 40 person-hours
- Environment setup: 10 hours
- Project initialization: 15 hours
- Structure and dependencies: 15 hours

**Deliverables:**
- ✅ Working development environment for all team members
- ✅ Initialized Git repository with basic structure
- ✅ Running React frontend (Hello World)
- ✅ Running Express backend with test endpoint
- ✅ MongoDB Atlas cluster with connection established

---

### PHASE 3: Backend Development - Core Features (3 weeks)
**Duration:** Week 4-6
**Team Involvement:** Members 2, 3, 5 (Backend) + Member 6 (Data Science)
**Sprints:** Sprint 1 & Sprint 2

**Objectives:**
- Implement authentication system
- Create plant database models and APIs
- Develop user management features

#### Sprint 1: Authentication & User Management (Week 4-5)

**Tasks:**

1. **User Model & Schema** (Week 4, Day 1-2) - Member 5
   - Define User schema with Mongoose
   - Implement user_info structure
   - Setup embedded bookmarks and notes
   - Add timestamps and indexes
   - **Deliverable**: User.js model file

2. **Authentication System** (Week 4, Day 3-5) - Member 2
   - Implement user registration endpoint (/signup)
     - Email and password validation with Zod
     - Password hashing with bcryptjs
     - Generate JWT token
   - Implement user login endpoint (/signin)
     - Credential verification
     - JWT token generation
   - **Deliverable**: UserController.js with signup/signin

3. **Authentication Middleware** (Week 5, Day 1) - Member 2
   - Create JWT verification middleware
   - Implement role-based authorization (user/admin)
   - Test protected routes
   - **Deliverable**: authMiddleware.js

4. **Plant Model & Schema** (Week 5, Day 2-3) - Member 5
   - Define Plant schema with all attributes
   - Setup indexes for search optimization
   - Add validation rules
   - **Deliverable**: Plant.js model file

5. **Basic Plant APIs** (Week 5, Day 4-5) - Member 3
   - GET /plant/all (fetch all plants)
   - GET /plant/:id (fetch single plant)
   - POST /plant/add (admin only - add plant)
   - **Deliverable**: PlantController.js with basic CRUD

**Team Allocation:**
- **Member 2**: Authentication system (20 hours)
- **Member 3**: Plant CRUD APIs (20 hours)
- **Member 5**: Database models and schemas (15 hours)
- **Member 6**: Prepare sample plant data for testing (10 hours)

**Estimated Effort:** 65 person-hours

#### Sprint 2: Search, Filter & User Features (Week 6)

**Tasks:**

1. **Search Functionality** (Week 6, Day 1-2) - Member 3
   - Implement text search by plant name
   - Create MongoDB text indexes
   - Add search endpoint: GET /plant/search?query=...
   - Test with various queries
   - **Deliverable**: Search function in PlantController

2. **Filter Implementation** (Week 6, Day 3) - Member 3
   - Implement filter endpoint: GET /plant/filter
   - Support filtering by medicinal use, region, AYUSH type
   - Combine multiple filter parameters
   - **Deliverable**: Filter function in PlantController

3. **Bookmark & Notes APIs** (Week 6, Day 4-5) - Member 2
   - POST /user/addBookmark (authenticated)
   - POST /user/addNote (authenticated)
   - GET /user/bookmarks (authenticated)
   - **Deliverable**: Bookmark/Notes functions in UserController

4. **Admin Authorization** (Week 6, Day 5) - Member 5
   - Add admin role check middleware
   - Protect admin-only routes
   - Test admin vs user access
   - **Deliverable**: Role-based middleware

5. **API Testing** (Week 6, ongoing) - All backend members
   - Create Postman collection
   - Test all endpoints
   - Document request/response formats
   - **Deliverable**: Postman collection file

**Team Allocation:**
- **Member 3**: Search and filter (15 hours)
- **Member 2**: Bookmark and notes (20 hours)
- **Member 5**: Admin authorization (10 hours)

**Estimated Effort:** 75 person-hours

**Phase 3 Total Effort:** 140 person-hours

**Deliverables:**
- ✅ Complete authentication system with JWT
- ✅ User and Plant models
- ✅ CRUD operations for plants
- ✅ Search and filter functionality
- ✅ Bookmark and notes features
- ✅ Protected routes with authorization
- ✅ Postman API documentation

---

### PHASE 4: Frontend Development - Core UI (3 weeks)
**Duration:** Week 7-9
**Team Involvement:** Members 1, 3, 4 (Frontend)
**Sprints:** Sprint 3 & Sprint 4

**Objectives:**
- Build essential UI components
- Implement routing and navigation
- Connect frontend to backend APIs

#### Sprint 3: Layout & Authentication UI (Week 7-8)

**Tasks:**

1. **Navbar & Footer Components** (Week 7, Day 1-2) - Member 4
   - Create responsive Navbar with links
   - Add logo and navigation menu
   - Implement login/signup buttons
   - Create Footer with information
   - **Deliverable**: Navbar.jsx, Footer.jsx

2. **Home Page** (Week 7, Day 3-5) - Member 1
   - Hero section with herbal garden theme
   - Featured plants section
   - Call-to-action buttons
   - Responsive design
   - **Deliverable**: Home.jsx, Hero.jsx

3. **Login & Signup Forms** (Week 8, Day 1-3) - Member 4
   - Create login form with validation
   - Create signup form with validation
   - Connect to authentication APIs
   - Store JWT token in localStorage
   - Handle success/error responses
   - **Deliverable**: Login.jsx, Signup.jsx

4. **Plant Collection Page** (Week 8, Day 3-5) - Member 1
   - Display grid of plant cards
   - Fetch plants from API (GET /plant/all)
   - Add loading states
   - Implement pagination
   - **Deliverable**: PlantCategory.jsx, Item.jsx (plant card component)

**Team Allocation:**
- **Member 1**: Home and Collection pages (20 hours)
- **Member 4**: Navbar, Footer, Login/Signup (15 hours)
- **Member 3**: Helper components and styling (10 hours)

**Estimated Effort:** 70 person-hours

#### Sprint 4: Plant Details & User Features (Week 9)

**Tasks:**

1. **Plant Detail Page** (Week 9, Day 1-3) - Member 3
   - Display comprehensive plant information
   - Show botanical name, common names, description
   - Display medicinal uses, cultivation, habitat
   - Add bookmark and note buttons
   - Connect to GET /plant/:id API
   - **Deliverable**: PlantPage.jsx

2. **Search & Filter UI** (Week 9, Day 4-5) - Member 4
   - Create search input with real-time results
   - Build filter dropdown component
   - Implement filter by medicinal use, region, type
   - Connect to search and filter APIs
   - **Deliverable**: Filter.jsx, Search component

3. **User Profile Page** (Week 9, Day 4-5) - Member 1
   - Display user information
   - Show bookmarked plants list
   - Display notes with plant information
   - Connect to GET /user/profile API
   - **Deliverable**: Profile.jsx

4. **AYUSH Information Pages** (Week 9, ongoing) - Member 3
   - Create pages for each AYUSH system
   - Add educational content
   - Simple, informative layouts
   - **Deliverable**: AboutUs.jsx, veda.jsx

5. **Integration Testing** (Week 9, ongoing) - All frontend members
   - Test navigation flows
   - Verify API integrations
   - Fix bugs and UI issues
   - Responsive testing

**Team Allocation:**
- **Member 3**: Plant detail page, AYUSH pages (20 hours)
- **Member 4**: Search and filter UI (20 hours)
- **Member 1**: User profile page (15 hours)

**Estimated Effort:** 70 person-hours

**Phase 4 Total Effort:** 140 person-hours

**Deliverables:**
- ✅ Complete application layout with navigation
- ✅ Home page with hero section
- ✅ Login and signup functionality
- ✅ Plant collection page with cards
- ✅ Plant detail page with full information
- ✅ Search and filter working UI
- ✅ User profile with bookmarks and notes
- ✅ AYUSH information pages

---

### PHASE 5: Advanced Features - 3D/AR/VR (2 weeks)
**Duration:** Week 10-11
**Team Involvement:** Member 4 (AR/VR Lead) + Member 1
**Sprint:** Sprint 5

**Objectives:**
- Integrate Three.js for 3D model viewing
- Implement AR functionality with Google Model Viewer
- Embed VR tour

**Tasks:**

1. **Three.js Integration** (Week 10, Day 1-3) - Member 4
   - Install Three.js and required loaders
   - Create ModelViewer component
   - Setup scene, camera, lights
   - Configure OrbitControls for interaction
   - **Deliverable**: ModelViewer.jsx

2. **3D Model Loading** (Week 10, Day 4-5) - Member 4
   - Implement GLTF loader for .glb files
   - Add model centering and camera adjustment
   - Handle loading states and errors
   - Test with sample plant models
   - **Deliverable**: 3D viewing functionality

3. **Rotation & Zoom Controls** (Week 11, Day 1-2) - Member 4
   - Implement 360-degree rotation
   - Add zoom in/out controls
   - Optimize performance
   - Add pan controls
   - **Deliverable**: Fully interactive 3D viewer

4. **Google Model Viewer for AR** (Week 11, Day 3-4) - Member 4
   - Install model-viewer library
   - Add AR button to plant detail pages
   - Configure AR settings (ar-modes, camera-controls)
   - Test on AR-compatible devices
   - **Deliverable**: AR viewing capability

5. **VR Tour Integration** (Week 11, Day 5) - Member 1
   - Create Lapentor account
   - Embed 360° virtual tour iframe
   - Create Tour component
   - Add to navigation
   - **Deliverable**: Tour.jsx with embedded VR experience

6. **Source 3D Models** (Week 10-11, ongoing) - Member 4
   - Find free 3D plant models (Sketchfab, TurboSquid)
   - Download and optimize .glb files (< 10MB each)
   - Test models in viewer
   - Upload to cloud storage
   - **Deliverable**: 20-30 plant 3D models

**Team Allocation:**
- **Member 4**: Three.js, AR implementation (35 hours)
- **Member 1**: VR tour, 3D model sourcing (10 hours)

**Estimated Effort:** 80 person-hours

**Deliverables:**
- ✅ Working 3D plant model viewer with Three.js
- ✅ Rotation, zoom, pan controls
- ✅ AR button on plant pages
- ✅ AR viewing on compatible mobile devices
- ✅ Embedded 360° VR tour
- ✅ Collection of 20-30 3D plant models

---

### PHASE 6: AI/ML Integration (2 weeks)
**Duration:** Week 12-13
**Team Involvement:** Member 6 (Data Scientist Lead) + Member 2
**Sprint:** Sprint 6

**Objectives:**
- Implement AI-based plant identification
- Integrate with Plant.id API or TensorFlow.js
- Create image upload functionality

**Tasks:**

1. **Research & Select AI Approach** (Week 12, Day 1-2) - Member 6
   - Compare Plant.id API vs TensorFlow.js
   - Evaluate accuracy, cost, and complexity
   - Make final decision
   - **Decision**: Plant.id API (higher accuracy, easier integration)

2. **Plant.id API Setup** (Week 12, Day 2) - Member 6
   - Create Plant.id account
   - Get API key
   - Test API endpoints with sample images
   - Understand response format
   - **Deliverable**: API credentials and documentation

3. **Backend Image Upload** (Week 12, Day 3-4) - Member 2
   - Create endpoint: POST /ai/identify
   - Implement file upload with Multer
   - Validate image file type and size
   - Store temporary file or use base64
   - **Deliverable**: Image upload endpoint

4. **AI Service Integration** (Week 12, Day 5 - Week 13, Day 2) - Member 6
   - Send image to Plant.id API
   - Parse identification results
   - Extract plant names and confidence scores
   - Match results to database plants
   - Return top 3-5 suggestions
   - **Deliverable**: AI identification service

5. **Frontend Upload UI** (Week 13, Day 2-3) - Member 2
   - Create image upload component
   - Add drag-and-drop support
   - Show preview of uploaded image
   - Display loading state during processing
   - **Deliverable**: AI identification UI

6. **Results Display** (Week 13, Day 4) - Member 2
   - Show identification results with confidence
   - Display matched plant cards
   - Link to full plant details
   - Handle "no match" scenarios
   - **Deliverable**: Results display component

7. **Testing & Accuracy Improvement** (Week 13, Day 5) - Member 6
   - Test with various plant images
   - Analyze accuracy of results
   - Fine-tune matching algorithm
   - Document limitations
   - **Deliverable**: Testing report

**Team Allocation:**
- **Member 6**: AI research, API integration, testing (25 hours)
- **Member 2**: Backend upload, frontend UI (15 hours)

**Estimated Effort:** 80 person-hours

**Deliverables:**
- ✅ Working AI plant identification feature
- ✅ Image upload functionality
- ✅ Integration with Plant.id API
- ✅ Results display with confidence scores
- ✅ Matching to database plants
- ✅ Error handling for failed identifications

---

### PHASE 7: Quiz Module (2 weeks)
**Duration:** Week 14-15
**Team Involvement:** Members 2, 5 (Backend + Frontend)
**Sprint:** Sprint 7

**Objectives:**
- Implement quiz database and APIs
- Create quiz UI with question display
- Add scoring and result tracking

**Tasks:**

1. **Quiz Schema & Model** (Week 14, Day 1-2) - Member 5
   - Define Quiz schema with embedded questions
   - Define QuizResult schema
   - Add validation rules
   - Create sample quiz data
   - **Deliverable**: Quiz.js, QuizResult.js models

2. **Quiz CRUD APIs** (Week 14, Day 3-4) - Member 5
   - POST /quiz/create (admin) - create new quiz
   - GET /quiz/all - list all quizzes
   - GET /quiz/:id - get quiz with questions
   - PUT /quiz/:id (admin) - edit quiz
   - DELETE /quiz/:id (admin) - delete quiz
   - **Deliverable**: QuizController.js

3. **Quiz Result APIs** (Week 14, Day 5) - Member 5
   - POST /quiz/:id/submit - submit quiz answers
   - Calculate score based on correct answers
   - Save result to database
   - GET /user/quiz-history - get user's quiz results
   - **Deliverable**: Quiz result functions

4. **Quiz UI Components** (Week 15, Day 1-3) - Member 2
   - Create QuizList component
   - Create QuizQuestion component
   - Display one question at a time
   - Add "Next" and "Previous" buttons
   - Show progress indicator
   - **Deliverable**: Quiz UI components

5. **Timer Implementation** (Week 15, Day 3) - Member 2
   - Add countdown timer
   - Auto-submit on time expiry
   - Display remaining time
   - **Deliverable**: Timer component

6. **Scorecard & Results Page** (Week 15, Day 4-5) - Member 2
   - Display final score
   - Show correct answers
   - Highlight user's mistakes
   - Add explanation for answers
   - Option to retake quiz
   - **Deliverable**: QuizResults.jsx

7. **Quiz History** (Week 15, Day 5) - Member 2
   - Display past quiz attempts in profile
   - Show scores and dates
   - Calculate average performance
   - **Deliverable**: Quiz history in profile

**Team Allocation:**
- **Member 5**: Quiz backend (15 hours)
- **Member 2**: Quiz frontend (20 hours)

**Estimated Effort:** 80 person-hours

**Deliverables:**
- ✅ Complete quiz database schema
- ✅ Quiz CRUD APIs (admin functionality)
- ✅ Quiz attempt and scoring system
- ✅ Quiz UI with question display
- ✅ Timer functionality
- ✅ Scorecard and results page
- ✅ Quiz history in user profile
- ✅ 50+ sample questions

---

### PHASE 8: Admin Panel (1.5 weeks)
**Duration:** Week 15 (partial) - Week 16
**Team Involvement:** Members 1, 3
**Sprint:** Part of Sprint 7 and Sprint 8

**Objectives:**
- Create admin dashboard UI
- Implement plant management forms
- Add quiz management interface

**Tasks:**

1. **Admin Dashboard Layout** (Week 15-16, Day 1-2) - Member 1
   - Create admin panel route
   - Build dashboard with statistics cards
   - Show total plants, users, quizzes
   - Add navigation sidebar
   - **Deliverable**: AdminDashboard.jsx

2. **Plant Management Forms** (Week 16, Day 2-4) - Member 1
   - Create "Add Plant" form with all fields
   - Create "Edit Plant" form (pre-filled)
   - Add field validation
   - Connect to POST /plant/add and PUT /plant/edit
   - Display plant list with edit/delete buttons
   - **Deliverable**: PlantManagement.jsx, AddPlantForm.jsx

3. **Image Upload UI** (Week 16, Day 4) - Member 3
   - Create image upload component for plants
   - Add file drag-and-drop
   - Show image preview
   - Connect to cloud storage API (Cloudinary)
   - **Deliverable**: ImageUpload.jsx

4. **Quiz Management Interface** (Week 16, Day 5-6) - Member 3
   - Create "Add Question" form
   - Display list of questions
   - Edit and delete question functionality
   - Organize questions by quiz
   - **Deliverable**: QuizManagement.jsx

5. **User Analytics** (Week 16, Day 6) - Member 1
   - Display user count
   - Show popular plants
   - Display quiz performance metrics
   - Simple charts with Chart.js (optional)
   - **Deliverable**: Analytics component

**Team Allocation:**
- **Member 1**: Admin dashboard, plant forms (20 hours)
- **Member 3**: Image upload, quiz management (20 hours)

**Estimated Effort:** 70 person-hours

**Deliverables:**
- ✅ Complete admin panel interface
- ✅ Plant management (add, edit, delete)
- ✅ Image upload functionality
- ✅ 3D model upload support
- ✅ Quiz question management
- ✅ User analytics dashboard

---

### PHASE 9: Testing & Bug Fixes (1 week)
**Duration:** Week 16 (partial) - Week 17
**Team Involvement:** All 6 members
**Sprint:** Sprint 8

**Objectives:**
- Comprehensive testing of all features
- Bug identification and fixing
- Performance optimization

**Tasks:**

1. **Unit Testing** (Week 17, Day 1-2) - All members
   - Write tests for critical backend functions
   - Test authentication functions
   - Test CRUD operations
   - Use Jest or Mocha for testing
   - **Target**: 70% code coverage

2. **Integration Testing** (Week 17, Day 2-3) - All members
   - Test complete user workflows
   - Test API integrations
   - Verify frontend-backend communication
   - Test authentication flow end-to-end

3. **User Acceptance Testing** (Week 17, Day 3) - All members
   - Create test scenarios for each feature
   - Execute test cases
   - Document results
   - **Deliverable**: Test case report

4. **Bug Fixing** (Week 17, Day 4-5) - All members
   - Fix identified bugs by priority
   - Retest after fixes
   - Update documentation

5. **Performance Optimization** (Week 17, Day 4-5) - Members 2, 5
   - Optimize database queries
   - Add database indexes
   - Implement image lazy loading
   - Optimize 3D model sizes
   - Test page load times

6. **Responsive Design Testing** (Week 17, ongoing) - Members 1, 3, 4
   - Test on various screen sizes (320px to 4K)
   - Fix layout issues
   - Test on different browsers
   - Verify mobile functionality

7. **Cross-browser Testing** (Week 17, Day 5) - All members
   - Test on Chrome, Firefox, Safari, Edge
   - Fix browser-specific issues

**Team Allocation:**
- All members: 15-20 hours each

**Estimated Effort:** 100 person-hours

**Deliverables:**
- ✅ Unit test suite with 70%+ coverage
- ✅ Integration test results
- ✅ UAT test case report
- ✅ Bug tracking and resolution log
- ✅ Performance optimization report
- ✅ Cross-browser compatibility verification

---

### PHASE 10: Documentation & Deployment (1 week)
**Duration:** Week 17 (partial) - Week 18
**Team Involvement:** All 6 members
**Sprint:** Sprint 8 completion

**Objectives:**
- Complete project documentation
- Deploy to production
- Final testing and handover

**Tasks:**

1. **Code Documentation** (Week 18, Day 1-2) - All members
   - Add comments to complex functions
   - Document API endpoints
   - Update README files
   - Create inline code documentation

2. **API Documentation** (Week 18, Day 2) - Members 2, 5
   - Complete Postman collection
   - Add request/response examples
   - Document authentication requirements
   - **Deliverable**: API Documentation

3. **User Manual** (Week 18, Day 3) - Member 1
   - Create user guide for general users
   - Create admin guide for content management
   - Add screenshots and step-by-step instructions
   - **Deliverable**: User Manual PDF

4. **Deployment Setup** (Week 18, Day 3-4) - Member 2
   - Setup production MongoDB Atlas cluster
   - Configure environment variables
   - Deploy backend to Railway/Heroku
   - Deploy frontend to Vercel/Netlify
   - Configure domain (if available)
   - **Deliverable**: Production URLs

5. **Production Testing** (Week 18, Day 4-5) - All members
   - Test all features on production
   - Verify database connections
   - Test API endpoints
   - Check performance
   - Fix deployment issues

6. **Report Writing** (Week 18, ongoing) - All members
   - Complete capstone project report
   - Include all sections: Introduction, System Description, Design, Scheduling
   - Add screenshots and diagrams
   - Format according to university guidelines
   - **Deliverable**: 22-page project report

7. **Final Presentation Preparation** (Week 18, Day 5) - All members
   - Create PowerPoint presentation
   - Prepare demo script
   - Practice presentation
   - **Deliverable**: Presentation slides

**Team Allocation:**
- All members: 15-20 hours each

**Estimated Effort:** 110 person-hours

**Deliverables:**
- ✅ Complete code documentation
- ✅ API documentation (Postman collection)
- ✅ User manual with screenshots
- ✅ Deployed production application
- ✅ 22-page capstone project report
- ✅ Project presentation slides
- ✅ GitHub repository with complete code

---

## 4.3 Work Distribution Among Team Members

### Team Member Roles and Responsibilities

**Member 1: Full-stack Developer & Team Lead**

**Primary Responsibilities:**
- Overall project coordination
- Requirement gathering and documentation
- Frontend development (React.js)
- Project management and reporting

**Assigned Tasks:**
- Home page and hero section development
- Plant collection page
- User profile page
- Admin dashboard layout
- VR tour integration
- User manual creation
- Final presentation coordination

**Estimated Hours:** ~150 hours over 18 weeks
- Planning: 20 hours
- Frontend development: 80 hours
- Admin panel: 20 hours
- Testing & Documentation: 30 hours

---

**Member 2: Full-stack Developer (Backend Specialist)**

**Primary Responsibilities:**
- Backend API development
- Authentication system
- Database integration
- Frontend integration

**Assigned Tasks:**
- User authentication (signup/signin)
- JWT token implementation
- Bookmark and notes APIs
- AI plant identification backend
- Image upload functionality
- Quiz frontend UI
- Deployment to production

**Estimated Hours:** ~150 hours over 18 weeks
- Backend core features: 40 hours
- Authentication: 20 hours
- AI integration: 15 hours
- Quiz UI: 20 hours
- Testing: 25 hours
- Deployment: 15 hours
- Documentation: 15 hours

---

**Member 3: Full-stack Developer (Frontend Specialist)**

**Primary Responsibilities:**
- Frontend UI/UX implementation
- Component development
- Backend API support
- AYUSH content creation

**Assigned Tasks:**
- Plant detail page
- Search and filter backend APIs
- AYUSH information pages
- Helper components and styling
- Image upload UI for admin
- Quiz management interface
- Cross-browser testing

**Estimated Hours:** ~140 hours over 18 weeks
- Frontend components: 60 hours
- Backend APIs: 25 hours
- Admin panel: 20 hours
- Testing: 20 hours
- Documentation: 15 hours

---

**Member 4: Full-stack Developer (AR/VR Integration Specialist)**

**Primary Responsibilities:**
- 3D/AR/VR feature implementation
- Three.js integration
- Frontend UI components
- Media sourcing

**Assigned Tasks:**
- Navbar and Footer components
- Login and Signup forms
- Search and filter UI
- Three.js 3D model viewer
- Google Model Viewer AR integration
- 3D model sourcing and optimization
- Responsive design testing

**Estimated Hours:** ~140 hours over 18 weeks
- Frontend components: 35 hours
- 3D/AR/VR implementation: 70 hours
- Testing: 20 hours
- Documentation: 15 hours

---

**Member 5: Full-stack Developer (Database & API Design Specialist)**

**Primary Responsibilities:**
- Database schema design
- Mongoose model creation
- Backend API development
- Data validation

**Assigned Tasks:**
- User model and schema
- Plant model and schema
- Quiz and QuizResult models
- Admin authorization middleware
- Quiz CRUD APIs
- Database optimization and indexing
- API documentation

**Estimated Hours:** ~140 hours over 18 weeks
- Database design: 25 hours
- Model creation: 30 hours
- API development: 45 hours
- Testing: 25 hours
- Documentation: 15 hours

---

**Member 6: Data Scientist (AI/ML Specialist)**

**Primary Responsibilities:**
- AI plant identification
- Machine learning integration
- Data preparation
- Accuracy testing

**Assigned Tasks:**
- Research AI approaches
- Plant.id API integration
- AI service implementation
- Sample plant data preparation
- Testing and accuracy analysis
- Documentation of AI features

**Estimated Hours:** ~80 hours over 18 weeks
- Research: 15 hours
- AI implementation: 40 hours
- Data preparation: 10 hours
- Testing: 10 hours
- Documentation: 5 hours

---

## 4.4 Project Milestones

| Milestone | Week | Deliverables | Completion Criteria |
|-----------|------|--------------|---------------------|
| **M1**: Project Plan Approved | Week 2 | Requirements, Design docs, Timeline | ✓ Stakeholder approval |
| **M2**: Development Environment Ready | Week 3 | Running dev setup for all members | ✓ All members can run code |
| **M3**: Authentication Complete | Week 5 | Working login/signup | ✓ Users can register and login |
| **M4**: Core Backend APIs Ready | Week 6 | Plant CRUD, Search, Filter | ✓ All APIs tested in Postman |
| **M5**: Basic Frontend Complete | Week 9 | Home, Collection, Detail pages | ✓ Users can browse plants |
| **M6**: 3D/AR/VR Integrated | Week 11 | Working 3D viewer, AR, VR tour | ✓ Users can view plants in 3D/AR |
| **M7**: AI Feature Working | Week 13 | Plant identification from images | ✓ AI can identify uploaded images |
| **M8**: Quiz Module Complete | Week 15 | Users can take quizzes | ✓ Scoring and history work |
| **M9**: Admin Panel Complete | Week 16 | Admins can manage content | ✓ CRUD operations work |
| **M10**: Testing Complete | Week 17 | All tests passed, bugs fixed | ✓ UAT sign-off |
| **M11**: Production Deployment | Week 18 | Live application | ✓ App accessible online |
| **M12**: Project Submission | Week 18 | Final report and presentation | ✓ Documents submitted |

---

## 4.5 Risk Management

### Risk Identification and Mitigation

| Risk ID | Risk Description | Probability | Impact | Mitigation Strategy | Contingency Plan |
|---------|------------------|-------------|--------|---------------------|------------------|
| **R-01** | 3D model availability - difficulty finding free botanical models | High | Medium | Use Sketchfab, TurboSquid free models; simplify to fewer plants | Use placeholder models or high-quality images only |
| **R-02** | AI accuracy issues - plant identification not reliable | Medium | High | Use established Plant.id API instead of custom model | Provide manual search as primary, AI as secondary feature |
| **R-03** | Team member unavailability due to exams/illness | Medium | Medium | Cross-training on key features, documentation | Redistribute tasks, adjust timeline by 1 week |
| **R-04** | MongoDB Atlas free tier limitations | Low | Medium | Monitor usage, optimize queries | Upgrade to paid tier (M10, ~$57/month) if needed |
| **R-05** | Performance issues with 3D rendering on low-end devices | Low | Medium | Optimize model sizes, implement lazy loading | Provide "disable 3D" option, show images instead |
| **R-06** | Deployment challenges - environment configuration issues | Low | High | Early testing on staging environment | Use PaaS with simple deployment (Vercel, Railway) |
| **R-07** | API rate limits on free tiers (Plant.id, Cloudinary) | Medium | Medium | Monitor usage, implement caching | Request increased limits or use alternative providers |
| **R-08** | Browser compatibility issues | Low | Low | Test on major browsers early | Document unsupported browsers, provide fallbacks |
| **R-09** | Data loss due to no backups | Low | High | Setup MongoDB Atlas automated backups | Export database weekly to local backups |
| **R-10** | Scope creep - adding too many features | Medium | High | Strict adherence to prioritized backlog | Focus on MVP features, defer nice-to-haves |

### Risk Monitoring Plan

**Weekly Risk Review:**
- Discuss active risks in weekly team meeting
- Update risk status and probability
- Implement mitigation strategies proactively
- Document new risks as they emerge

**Early Warning Indicators:**
- Task completion falling behind schedule → R-03, R-10
- API error rates increasing → R-07
- Performance complaints → R-05
- Team members reporting blockers → R-03

---

## 4.6 Budget Estimation

### Resource Costs (18 weeks)

| Resource | Description | Cost | Notes |
|----------|-------------|------|-------|
| **Development** |  |  |  |
| Team Labor | 6 members × 150 avg hours × ₹0 | ₹0 | Academic project - no cost |
| **Infrastructure** |  |  |  |
| MongoDB Atlas | M0 Free Tier | ₹0 | 512MB storage, sufficient for development |
| Cloud Storage (Cloudinary) | Free Tier (25GB storage) | ₹0 | Upgrade if needed: ~₹1000/month |
| Hosting - Frontend (Vercel) | Free Tier | ₹0 | Unlimited bandwidth |
| Hosting - Backend (Railway) | Free Tier | ₹0 | 500 hours/month |
| Domain Name (optional) | .com domain | ~₹800/year | Optional |
| **APIs & Services** |  |  |  |
| Plant.id API | Free trial (100 identifications) | ₹0 | Paid: $29/month for 500 |
| Lapentor VR Platform | Free Tier | ₹0 | Embedded tour |
| **Tools** |  |  |  |
| GitHub | Free for students | ₹0 | Version control |
| VS Code | Free | ₹0 | Code editor |
| Postman | Free Tier | ₹0 | API testing |
| Figma | Free Tier | ₹0 | UI/UX design |
| **Total Budget** |  | **₹800** | Optional domain only |

### Post-Launch Costs (Monthly)

If project continues beyond academic submission:

| Service | Free Tier | Paid Tier (if needed) |
|---------|-----------|------------------------|
| MongoDB Atlas | ✓ M0 (512MB) | M10: ₹4500/month (10GB) |
| Cloudinary | ✓ 25GB | ₹2000/month (100GB) |
| Vercel | ✓ Unlimited | ₹1500/month (Pro) |
| Railway | ✓ 500 hours | ₹2000/month (Unlimited) |
| Plant.id API | ✓ 100/month | ₹2300/month (500) |
| **Total** | **₹0/month** | **₹12,300/month** |

**Note**: Project is designed to work entirely on free tiers during development.

---

## 4.7 Project Timeline Summary

### Gantt Chart Overview

```
Weeks:  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18
───────────────────────────────────────────────────────────────
Planning      ██
Setup            ██
Backend Core        ██ ██ ██
Frontend                  ██ ██ ██
3D/AR/VR                           ██ ██
AI Integration                           ██ ██
Quiz Module                                    ██ ██
Admin Panel                                       ██ ██
Testing                                              ██ ██
Deploy & Docs                                           ██ ██
───────────────────────────────────────────────────────────────
```

### Total Effort Summary

| Phase | Duration | Team Members | Estimated Hours |
|-------|----------|--------------|-----------------|
| Planning | 2 weeks | All (6) | 80 |
| Setup | 1 week | All (6) | 40 |
| Backend Core | 3 weeks | 4 members | 140 |
| Frontend Core | 3 weeks | 3 members | 140 |
| 3D/AR/VR | 2 weeks | 2 members | 80 |
| AI Integration | 2 weeks | 2 members | 80 |
| Quiz Module | 2 weeks | 2 members | 80 |
| Admin Panel | 1.5 weeks | 2 members | 70 |
| Testing | 1 week | All (6) | 100 |
| Documentation | 1 week | All (6) | 110 |
| **TOTAL** | **18 weeks** | **6 members** | **920 hours** |

**Average per member:** ~153 hours over 18 weeks (~8.5 hours/week)

### Critical Path

The critical path for project completion:

1. Planning & Design (Week 1-2) → **Cannot start without this**
2. Environment Setup (Week 3) → **Blocks all development**
3. Backend Authentication (Week 4-5) → **Required for user features**
4. Plant CRUD APIs (Week 5-6) → **Required for frontend**
5. Frontend UI (Week 7-9) → **Required for user testing**
6. Testing (Week 17) → **Required for deployment**
7. Deployment (Week 18) → **Final deliverable**

**Critical dependencies** that could delay the project:
- MongoDB Atlas setup must complete before backend work
- Authentication must work before implementing user-specific features
- Backend APIs must be ready before frontend integration
- All features must be complete before comprehensive testing

---

*End of Chapter 4*

**Total Pages: Approximately 8-10 pages when formatted**

---

**COMPLETE REPORT SUMMARY:**

✅ **Chapter 1: Introduction** (8-10 pages)
✅ **Chapter 2: System Description** (12-14 pages)
✅ **Chapter 3: Design** (10-12 pages)
✅ **Chapter 4: Scheduling and Estimates** (8-10 pages)

**TOTAL: 38-46 pages of detailed technical content**

**Note**: The final formatted report with title page, table of contents, acknowledgments, references, and appendices will meet the 22-page minimum requirement when properly formatted with appropriate spacing, margins, and layout.

