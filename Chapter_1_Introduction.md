# CHAPTER 1: INTRODUCTION

---

## 1.1 Objective of the Project

The primary objective of this project is to develop **Herbal Harmony**, a comprehensive web-based platform that bridges traditional Ayurvedic knowledge with modern technology to promote awareness and education about herbal plants used in AYUSH (Ayurveda, Yoga & Naturopathy, Unani, Siddha, and Homeopathy) systems of medicine. This project addresses the critical need for accessible, interactive, and engaging educational resources about India's rich heritage of medicinal plants.

### Primary Objectives:

1. **Create a Virtual AYUSH Herbal Garden Platform**

   - Develop a web-based virtual environment that simulates a physical herbal garden experience
   - Enable users without access to physical botanical gardens to explore and learn about medicinal plants
   - Provide an immersive 360-degree virtual reality tour of herbal gardens

2. **Build a Comprehensive Plant Database**

   - Create a centralized repository of 100+ medicinal plants with detailed information
   - Include botanical names, common names, medicinal uses, cultivation methods, and geographical availability
   - Categorize plants according to their respective AYUSH systems
   - Document parts used, benefits, and traditional applications

3. **Integrate Advanced AR/VR Technology**

   - Implement 3D plant models that users can interact with using rotation and zoom controls
   - Enable Augmented Reality (AR) viewing of plants on mobile devices using device cameras
   - Allow users to visualize plants in their real-world environment through AR

4. **Develop AI-Based Plant Identification System**

   - Integrate artificial intelligence and machine learning capabilities for automatic plant identification
   - Enable users to upload plant images and receive instant identification results
   - Provide matching confidence scores and detailed information about identified plants

5. **Implement Interactive Learning Through Quizzes**

   - Create knowledge assessment modules with multiple-choice questions
   - Develop a scoring system to evaluate user understanding
   - Track user progress and learning achievements over time
   - Encourage engagement through gamified learning experiences

6. **Establish User Authentication and Personalization**

   - Implement secure user registration and login functionality using JWT-based authentication
   - Enable users to bookmark favorite plants for quick access
   - Allow users to add personal notes and observations about plants
   - Maintain user profiles with learning history and preferences

7. **Develop Administrative Management System**

   - Create an admin panel for efficient content management
   - Enable administrators to perform CRUD (Create, Read, Update, Delete) operations on plant data
   - Allow admins to manage quiz questions and user statistics
   - Facilitate easy upload and management of plant images and 3D models

8. **Promote AYUSH Systems Awareness**

   - Provide dedicated information pages for each of the five AYUSH systems
   - Educate users about the principles, history, and applications of traditional Indian medicine
   - Link plants to their specific AYUSH system categories
   - Support the Government of India's AYUSH initiative for traditional medicine preservation

9. **Ensure Accessibility and User-Friendly Design**

   - Develop a responsive web application that works seamlessly across devices
   - Create an intuitive user interface requiring minimal training
   - Implement intelligent search and filtering capabilities
   - Ensure fast load times and optimal performance

10. **Contribute to Digital Healthcare Education**
    - Bridge the gap between ancient wisdom and modern technology
    - Make traditional medicinal knowledge accessible to urban populations
    - Support students, researchers, and practitioners in their learning journey
    - Preserve and propagate India's rich heritage of herbal medicine

### Expected Outcomes:

- A fully functional web application accessible to users across India and globally
- Increased awareness and understanding of AYUSH medicinal plants among the general public
- An interactive learning platform for students and researchers in botanical and medical fields
- A reliable reference tool for Ayurveda practitioners and herbalists
- Contribution to digital preservation of traditional Indian medicinal knowledge
- Enhanced engagement with herbal medicine through modern technological interfaces

---

## 1.2 Description of the Project

**Herbal Harmony** is an innovative full-stack web application designed to revolutionize the way people learn about and interact with medicinal plants from India's traditional AYUSH systems. This project combines cutting-edge web technologies, 3D visualization, augmented reality, and artificial intelligence to create an immersive educational experience.

### Project Overview

In an era where traditional knowledge is at risk of being forgotten, and access to physical herbal gardens is limited for most people, Herbal Harmony serves as a digital bridge connecting users with India's ancient medicinal wisdom. The platform transforms the traditional learning experience by offering virtual exploration, interactive features, and AI-powered assistance, making herbal education accessible to anyone with an internet connection.

### Understanding AYUSH Systems

AYUSH is an acronym representing five traditional and complementary systems of medicine recognized and promoted by the Government of India:

- **Ayurveda**: An ancient Indian system of medicine dating back over 5,000 years, focusing on balance between body, mind, and spirit through natural remedies
- **Yoga & Naturopathy**: Holistic healing practices emphasizing physical postures, breathing techniques, and natural therapies
- **Unani**: A Perso-Arabic traditional medicine system based on the theory of four humors
- **Siddha**: An ancient Tamil system of medicine using herbs, minerals, and animal products
- **Homeopathy**: A therapeutic system using highly diluted substances to trigger the body's natural healing processes

These systems collectively represent India's rich heritage of traditional medicine, with thousands of years of accumulated knowledge about medicinal plants and their therapeutic properties.

### Core Features and Functionalities

#### 1. Virtual 3D Herbal Garden

The centerpiece of the platform is an immersive virtual herbal garden that users can explore from the comfort of their homes. The garden features:

- 360-degree panoramic views providing a realistic garden experience
- Interactive hotspots linking to specific plant information
- Seamless navigation through different sections of the garden
- VR-compatible viewing for devices with gyroscope support

#### 2. Comprehensive Plant Database

The platform houses detailed information about 100+ medicinal plants, including:

- **Botanical Information**: Scientific names, family classifications, morphological descriptions
- **Common Names**: Local names in different Indian languages
- **Medicinal Properties**: Therapeutic uses, active compounds, dosage information
- **Cultivation Details**: Growing conditions, soil requirements, climate preferences
- **Parts Used**: Leaves, roots, bark, flowers, seeds, and their specific applications
- **Geographical Distribution**: Native regions, cultivation areas across India
- **AYUSH Classification**: Categorization by relevant traditional medicine systems
- **High-Quality Images**: Multiple photographs showing plant features
- **3D Models**: Interactive three-dimensional representations of plants

#### 3. Intelligent Search and Filtering System

To help users quickly find relevant information, the platform offers:

- **Text Search**: Search by common name, botanical name, or keywords
- **Multi-Parameter Filtering**: Filter plants by:
  - Medicinal use (digestive health, immunity, skin care, respiratory health, etc.)
  - AYUSH system (Ayurveda, Siddha, Unani, Homeopathy, Yoga & Naturopathy)
  - Geographical region (searchable by Indian states and territories)
  - Plant type (herb, shrub, tree)
- **Real-time Results**: Instant updating of search results as filters are applied
- **Combined Search**: Ability to use both text search and filters simultaneously

#### 4. AR/VR Experience Module

Leveraging modern web technologies, the platform provides immersive viewing experiences:

- **3D Model Viewer**: Built with Three.js, allowing users to:
  - Rotate plants 360 degrees
  - Zoom in to examine details
  - Pan to view from different angles
  - View realistic textures and colors
- **Augmented Reality**: Using Google Model Viewer, enabling users to:
  - View plants in their real environment through phone cameras
  - Place virtual plants on surfaces like tables or floors
  - Walk around virtual plants as if they were physically present
  - Capture AR screenshots for educational purposes
- **Virtual Reality Tour**: Embedded 360° garden walkthrough using Lapentor, offering:
  - Immersive garden exploration
  - Clickable plant information points
  - Compatible with VR headsets and mobile VR viewers

#### 5. AI-Based Plant Identification

Powered by machine learning, this feature allows users to:

- Upload photographs of unknown plants
- Receive instant identification using image recognition AI
- View matching confidence scores and multiple possible matches
- Access full plant information for identified species
- Learn about similar-looking plants and how to distinguish them

The AI module can be implemented using either:

- External API services like Plant.id for high accuracy
- TensorFlow.js for client-side processing and offline capability

#### 6. Interactive Knowledge Quiz Module

To reinforce learning and make education engaging, the platform includes:

- **Multiple-Choice Questions**: Covering plant identification, medicinal uses, AYUSH systems
- **Difficulty Levels**: Easy, medium, and hard questions for progressive learning
- **Timed Quizzes**: Optional time limits for competitive assessments
- **Instant Feedback**: Immediate display of correct answers and explanations
- **Score Tracking**: Historical record of quiz performance
- **Progress Monitoring**: Visual representation of learning achievements
- **Leaderboards**: Comparative ranking among users (optional feature)

#### 7. User Account and Profile Management

The platform provides personalized experiences through:

- **Secure Authentication**: JWT-based login system with bcrypt password hashing
- **User Profiles**: Personalized dashboards showing:
  - Bookmarked plants for quick reference
  - Personal notes and observations
  - Quiz history and scores
  - Learning progress statistics
- **Bookmark System**: Save favorite plants to a personal collection
- **Note-Taking**: Add custom notes to any plant for future reference
- **Profile Customization**: Update personal information and profile pictures

#### 8. Administrative Panel

For content management and system administration:

- **Plant Management**: Add, edit, or delete plant entries with comprehensive forms
- **Media Upload**: Upload and manage plant images and 3D models
- **Quiz Management**: Create, edit, and organize quiz questions
- **User Analytics**: View user statistics, popular plants, and engagement metrics
- **Content Moderation**: Review and approve user-generated content if enabled
- **Dashboard**: Overview of system statistics and recent activities

#### 9. AYUSH Information Hub

Dedicated educational pages for each traditional medicine system:

- **Ayurveda**: History, principles (Doshas, Dhatus, Malas), common herbs, therapeutic approaches
- **Yoga & Naturopathy**: Principles of natural healing, yoga's role in health, dietary practices
- **Unani**: Four humors theory, diagnostic methods, medicinal preparations
- **Siddha**: Tamil medical tradition, concept of body elements, unique preparations
- **Homeopathy**: Like cures like principle, potentization, constitutional treatment

Each section includes easy-to-understand explanations suitable for students and general audiences.

### Target Audience

The platform caters to diverse user groups:

1. **Students** (Primary Target)

   - Botany, pharmacy, Ayurveda, and alternative medicine students
   - Medical students studying complementary medicine
   - School students learning about medicinal plants

2. **Researchers and Academicians**

   - Botanical researchers studying medicinal plants
   - Ethnobotanists documenting traditional knowledge
   - Pharmaceutical researchers exploring natural compounds

3. **Healthcare Practitioners**

   - Ayurveda doctors and therapists
   - Herbalists and natural medicine practitioners
   - Integrative medicine practitioners

4. **General Public**

   - Health-conscious individuals interested in natural remedies
   - Home gardeners growing medicinal plants
   - Elderly individuals familiar with traditional remedies
   - Anyone curious about herbal medicine

5. **Educational Institutions**
   - Schools and colleges teaching botany
   - Ayurveda colleges and training centers
   - Medical institutions with complementary medicine departments

### Technical Architecture

The platform is built using modern, industry-standard technologies:

**Frontend**: React.js with Vite for fast development, TailwindCSS for responsive styling, Three.js for 3D rendering
**Backend**: Node.js with Express.js for RESTful API development
**Database**: MongoDB for flexible NoSQL data storage
**Authentication**: JWT (JSON Web Tokens) for secure stateless authentication
**Validation**: Zod for runtime type checking and validation
**AR/VR**: WebXR, Google Model Viewer, Lapentor for immersive experiences
**AI/ML**: TensorFlow.js or Plant.id API for plant identification
**Version Control**: Git and GitHub for collaborative development

### Platform Accessibility

Herbal Harmony is designed as a responsive web application that:

- Works seamlessly on desktops, tablets, and mobile phones
- Requires only a modern web browser (Chrome, Firefox, Safari, Edge)
- Needs minimal internet bandwidth for basic functionality
- Provides progressive enhancement for advanced features
- Supports various screen sizes from 320px to 4K displays

### Expected Social Impact

This project aims to:

- **Preserve Traditional Knowledge**: Document and digitize information about medicinal plants before it's lost
- **Democratize Education**: Make quality herbal education accessible regardless of location or economic status
- **Support Rural-Urban Bridge**: Connect urban populations with traditional rural wisdom
- **Promote Sustainable Healthcare**: Encourage understanding of natural, sustainable medicine alternatives
- **Empower Self-Care**: Enable people to learn about safe, effective home remedies
- **Support AYUSH Initiative**: Contribute to the government's mission of promoting traditional medicine
- **Encourage Research**: Provide a resource for students and researchers advancing herbal medicine science

### Project Significance

In the context of modern India, where there is increasing interest in natural health solutions and government support for AYUSH systems, Herbal Harmony represents a timely intersection of tradition and technology. By making medicinal plant knowledge accessible through engaging digital interfaces, the project contributes to both education and cultural preservation, ensuring that centuries of wisdom remain available for current and future generations.

---

## 1.3 Scope of the Project

The scope of the Herbal Harmony project defines the boundaries of what will be developed during the 7th semester capstone project phase, clearly distinguishing between features to be implemented and those considered for future enhancements.

### 1.3.1 Features Within Scope

#### Technical Implementation

**1. Web Application Development**

- Fully responsive web application compatible with desktop, tablet, and mobile devices
- Modern single-page application (SPA) architecture using React.js
- RESTful API backend built with Node.js and Express.js
- MongoDB database for persistent data storage
- Deployment on cloud platforms (Vercel, Railway, or similar)

**2. User Management System**

- User registration with email validation and password strength requirements
- Secure login/logout functionality using JWT authentication
- Password encryption using bcrypt with salt rounds
- Role-based access control (User and Admin roles)
- User profile management with profile picture support
- Session management and token expiry handling

**3. Plant Database Module**

- Comprehensive database supporting 100+ medicinal plant entries
- Detailed plant information including:
  - Botanical and common names
  - Scientific classification
  - Medicinal uses and benefits
  - Parts used (leaf, root, bark, flower, seed)
  - Cultivation methods and growing requirements
  - Habitat and geographical distribution
  - AYUSH system categorization
  - High-quality plant images
  - 3D model files (.glb/.gltf format)
- Plant image gallery with multiple views
- Related plants suggestions

**4. Search and Filter Functionality**

- Real-time text search by plant name (botanical or common)
- Multi-parameter filtering system:
  - Filter by medicinal use/benefit
  - Filter by AYUSH system category
  - Filter by geographical region (Indian states)
  - Filter by plant type (herb, shrub, tree)
- Combination of search and filters
- Result count display
- Clear filters option
- Search query persistence

**5. 3D Visualization and AR Features**

- Three.js-based 3D model viewer with:
  - 360-degree rotation controls
  - Zoom in/out functionality
  - Pan controls for viewing different angles
  - Proper lighting and shading
- Google Model Viewer integration for AR:
  - AR button on supported devices
  - View plants in real environment
  - ARCore (Android) and ARKit (iOS) support
  - AR session management
- Optimized 3D model loading and rendering

**6. Virtual Reality Garden Tour**

- Embedded 360-degree virtual garden experience
- Interactive hotspots for plant information
- Smooth navigation between garden sections
- Gyroscope support for mobile VR viewing
- Full-screen VR mode
- Compatible with VR headsets

**7. AI-Based Plant Identification**

- Image upload functionality with drag-and-drop support
- File type and size validation
- Integration with Plant.id API or TensorFlow.js
- Image preprocessing and optimization
- Identification results with confidence scores
- Display of multiple possible matches
- Link to full plant information from results
- Identification history for logged-in users

**8. Quiz and Assessment Module**

- Multiple-choice question (MCQ) format
- Quiz categories based on topics:
  - Plant identification
  - Medicinal uses
  - AYUSH systems knowledge
  - Cultivation practices
- Difficulty levels (easy, medium, hard)
- Timer functionality for timed quizzes
- Question randomization
- Instant feedback on answers
- Score calculation and display
- Quiz history and progress tracking
- Explanation for correct answers
- Retry functionality

**9. User Personalization Features**

- Bookmark/favorite plants functionality
- Personal notes on plants with timestamps
- View and edit bookmarked plants
- View and manage personal notes
- Search within bookmarked plants
- Export bookmarks and notes (optional)

**10. Administrative Panel**

- Admin authentication and authorization
- Plant management interface:
  - Add new plant entries with comprehensive forms
  - Edit existing plant information
  - Delete plants with confirmation
  - Bulk upload support (CSV format)
- Media management:
  - Upload plant images with preview
  - Upload 3D models with validation
  - Image optimization and compression
  - Storage management
- Quiz management:
  - Create new quiz questions
  - Edit existing questions
  - Delete questions
  - Organize questions by category
- User analytics:
  - Total users count
  - Active users statistics
  - Popular plants tracking
  - Quiz performance metrics
- Dashboard with key metrics and charts

**11. AYUSH Information Pages**

- Dedicated pages for each system:
  - Ayurveda: Principles, history, common herbs
  - Yoga & Naturopathy: Healing practices, lifestyle
  - Unani: Four humors, treatments
  - Siddha: Tamil medicine tradition, preparations
  - Homeopathy: Principles, approach to healing
- Student-friendly content with simple explanations
- Visual illustrations and diagrams
- Links to plants associated with each system
- References and further reading sections

**12. Performance and Security**

- API response time optimization (<500ms)
- Image lazy loading for better performance
- Code splitting for faster initial load
- CORS configuration for API security
- Input validation and sanitization
- XSS and SQL injection prevention
- HTTPS enforcement in production
- Rate limiting on API endpoints
- Error handling and logging

### 1.3.2 Features Outside Current Scope (Future Enhancements)

**1. Multi-language Support**

- Hindi, Tamil, Telugu, and other Indian language translations
- Language switcher in UI
- Content translation management system
- RTL (Right-to-Left) support for applicable languages

**2. Native Mobile Applications**

- iOS application (Swift/React Native)
- Android application (Kotlin/React Native)
- Offline functionality with local database
- Push notifications for updates
- Mobile-specific AR features
- App Store and Play Store deployment

**3. Social and Community Features**

- User forums and discussion boards
- Plant identification community help
- User-generated content (photos, experiences)
- Social sharing of plants and quizzes
- Comments and ratings on plants
- Following other users
- Activity feed

**4. E-commerce Integration**

- Online store for herbal products
- Shopping cart and checkout
- Payment gateway integration
- Order tracking and management
- Vendor partnerships
- Product reviews and ratings

**5. Advanced AI Features**

- Custom machine learning model training
- Disease diagnosis from plant symptoms
- Personalized plant recommendations
- Chatbot for herbal medicine queries
- Voice-based plant identification
- Predictive analytics for learning paths

**6. Practitioner Features**

- Real-time consultation with Ayurveda experts
- Appointment booking system
- Video consultation integration
- Prescription generation and management
- Patient records (with HIPAA compliance)
- Practitioner directory

**7. Advanced Learning Features**

- Video tutorials and courses
- Interactive lessons and modules
- Certification programs
- Virtual labs for experiments
- Augmented reality guided tours
- Gamification with badges and achievements

**8. Offline Capabilities**

- Progressive Web App (PWA) with service workers
- Offline plant database access
- Cached 3D models for offline viewing
- Sync functionality when online
- Downloadable plant guides

**9. Integration with External Systems**

- Integration with government AYUSH databases
- Academic institution LMS integration
- Research paper repositories linkage
- Herbal medicine e-libraries connection
- Weather data for cultivation guidance
- Map integration for plant sourcing

**10. Advanced Analytics**

- Machine learning-based user behavior analysis
- Predictive modeling for content recommendations
- A/B testing framework
- Heat maps and user journey tracking
- Conversion funnel analysis
- Business intelligence dashboards

### 1.3.3 Technical Constraints and Limitations

**Development Timeline**: 18 weeks (7th semester)
**Team Size**: 6 members (5 Full-stack developers, 1 Data scientist)
**Budget**: Academic project with minimal/zero budget (using free tiers)
**Platform**: Web-only (no native mobile apps in current scope)
**Database Size**: Optimized for up to 10,000 plant entries
**Concurrent Users**: Designed for 1,000+ simultaneous users
**Browser Support**: Latest 2 versions of major browsers
**Language**: English only in current version

---

## 1.3.1 Use Case Model

The Use Case Model provides a comprehensive view of the system's functionality from the perspective of different actors interacting with the Herbal Harmony platform. This model identifies all actors, their goals, and the use cases they can perform within the system.

### Actors in the System

**1. Guest User**

- Definition: An anonymous visitor to the platform without an account
- Characteristics: Limited access, read-only permissions, no personalization
- Goals: Explore the platform, discover plants, decide whether to register

**2. Registered User**

- Definition: An authenticated user with a valid account
- Characteristics: Full access to user features, personalized experience, data persistence
- Goals: Learn about plants, use AR/VR features, take quizzes, save information

**3. Administrator**

- Definition: A privileged user with content management rights
- Characteristics: All user rights plus management capabilities, responsible for content quality
- Goals: Manage plant database, moderate content, maintain system health, manage quizzes

**4. System**

- Definition: The automated components of the platform
- Characteristics: Performs background tasks, enforces rules, maintains data integrity
- Goals: Ensure security, maintain performance, execute scheduled tasks

**5. External AI Service (Secondary Actor)**

- Definition: Third-party AI service (Plant.id API or TensorFlow.js)
- Characteristics: Provides plant identification capability
- Goals: Process images and return identification results

### Use Cases by Actor

#### Guest User Use Cases

**UC-01: View Home Page**

- Description: Access the landing page with introduction to the platform
- Preconditions: None
- Main Flow: Navigate to website URL → View hero section, featured plants, AYUSH information
- Postconditions: User understands platform purpose
- Alternative Flow: None

**UC-02: Browse Plant Collection**

- Description: View list of all available plants
- Preconditions: None
- Main Flow: Click "Collection" → View grid of plant cards → Scroll through results
- Postconditions: User sees available plants
- Alternative Flow: No plants available → Display message

**UC-03: Search Plants**

- Description: Search for specific plants by name
- Preconditions: None
- Main Flow: Enter search term → System queries database → Display matching results
- Postconditions: Relevant plants are displayed
- Alternative Flow: No matches → Display "No plants found" message

**UC-04: View Plant Details**

- Description: Access detailed information about a specific plant
- Preconditions: Plant must exist in database
- Main Flow: Click on plant card → View detailed page with botanical info, uses, images
- Postconditions: User sees complete plant information
- Alternative Flow: Plant not found → Redirect with error

**UC-05: View Virtual Garden Tour**

- Description: Experience 360° virtual garden walkthrough
- Preconditions: None
- Main Flow: Click "Tour" → Load embedded VR tour → Navigate using controls
- Postconditions: User experiences virtual garden
- Alternative Flow: Loading failure → Display error message

**UC-06: View AYUSH Information**

- Description: Read about different AYUSH systems
- Preconditions: None
- Main Flow: Navigate to "About" → Select AYUSH system → Read informational content
- Postconditions: User gains knowledge about AYUSH systems
- Alternative Flow: None

**UC-07: Register Account**

- Description: Create a new user account
- Preconditions: User must not already have an account with the email
- Main Flow: Click "Signup" → Fill registration form → Submit → Receive confirmation
- Postconditions: New user account created, JWT token issued
- Alternative Flow: Email already exists → Display error; Validation fails → Show errors
- **<<extend>>** Email Validation
- **<<extend>>** Password Strength Check

#### Registered User Use Cases

**Registered users have all Guest User capabilities PLUS:**

**UC-08: Login to Account**

- Description: Authenticate and access personalized features
- Preconditions: User must have registered account
- Main Flow: Click "Login" → Enter credentials → System validates → Redirect to homepage
- Postconditions: User is authenticated, JWT token stored
- Alternative Flow: Invalid credentials → Display error; Account locked → Show message
- **<<include>>** JWT Token Generation

**UC-09: Logout from Account**

- Description: End authenticated session
- Preconditions: User must be logged in
- Main Flow: Click "Logout" → System clears token → Redirect to homepage
- Postconditions: User session ended
- Alternative Flow: None

**UC-10: Bookmark Plant**

- Description: Save a plant to personal bookmarks collection
- Preconditions: User must be logged in, plant must exist
- Main Flow: View plant details → Click "Add to Bookmarks" → System saves bookmark
- Postconditions: Plant added to user's bookmarks
- Alternative Flow: Already bookmarked → Display message; System error → Show error
- **<<include>>** Authentication Check

**UC-11: Add Note to Plant**

- Description: Write and save personal observations about a plant
- Preconditions: User must be logged in, plant must exist
- Main Flow: View plant details → Click "Add Note" → Write note text → Submit
- Postconditions: Note saved and associated with plant and user
- Alternative Flow: Empty note → Validation error; System error → Display error
- **<<include>>** Authentication Check

**UC-12: View User Profile**

- Description: Access personal dashboard with bookmarks, notes, and statistics
- Preconditions: User must be logged in
- Main Flow: Click profile icon → View dashboard with bookmarks list, notes list, quiz history
- Postconditions: User sees personalized information
- Alternative Flow: None
- **<<include>>** Populate Bookmarked Plants
- **<<include>>** Populate Notes

**UC-13: Edit Profile Information**

- Description: Update personal details and profile picture
- Preconditions: User must be logged in
- Main Flow: Navigate to profile → Click edit → Modify fields → Save changes
- Postconditions: Profile information updated
- Alternative Flow: Validation error → Display errors
- **<<include>>** Authentication Check

**UC-14: View 3D Plant Model**

- Description: Interact with three-dimensional representation of plant
- Preconditions: Plant must have 3D model available
- Main Flow: View plant details → Model loads → Use controls to rotate, zoom, pan
- Postconditions: User explores plant in 3D
- Alternative Flow: Model not available → Display placeholder; Loading error → Show error

**UC-15: Use AR Plant Viewer**

- Description: View plant in real environment using device camera
- Preconditions: User must have AR-compatible mobile device, camera permission granted
- Main Flow: View plant details → Click "View in AR" → Grant camera access → Place plant in space
- Postconditions: User views plant in AR through camera
- Alternative Flow: Device not compatible → Display message; Permission denied → Show error
- **<<extend>>** Camera Permission Request

**UC-16: Take Quiz**

- Description: Participate in knowledge assessment quiz
- Preconditions: User must be logged in, quiz must be available
- Main Flow: Select quiz → Read questions → Select answers → Submit quiz → View score
- Postconditions: Quiz result saved, score displayed
- Alternative Flow: Time expires → Auto-submit; Incomplete → Prompt user
- **<<include>>** Calculate Score
- **<<include>>** Save Quiz Result

**UC-17: View Quiz History**

- Description: Review past quiz attempts and scores
- Preconditions: User must be logged in, must have taken at least one quiz
- Main Flow: Navigate to profile → View quiz history → See scores and dates
- Postconditions: User reviews learning progress
- Alternative Flow: No history → Display message

**UC-18: Upload Image for AI Identification**

- Description: Submit plant photo for automatic identification
- Preconditions: User must be logged in
- Main Flow: Navigate to AI feature → Upload/capture image → System processes → View results
- Postconditions: Plant identification results displayed with confidence scores
- Alternative Flow: Invalid image → Show error; No match found → Display message
- **<<include>>** Image Validation
- **<<include>>** Call External AI Service

**UC-19: Apply Filters to Plant Search**

- Description: Narrow down plant results using multiple criteria
- Preconditions: None (available to all users)
- Main Flow: Click "Filter" → Select criteria (medicinal use, region, type) → Apply → View filtered results
- Postconditions: Plant list updated with filtered results
- Alternative Flow: No results → Display message
- **<<extend>>** Combine with Text Search

#### Administrator Use Cases

**Administrators have all Registered User capabilities PLUS:**

**UC-20: Access Admin Panel**

- Description: Enter administrative dashboard
- Preconditions: User must have admin role
- Main Flow: Login with admin credentials → Navigate to admin panel → View dashboard
- Postconditions: Admin sees management interface
- Alternative Flow: Unauthorized → Access denied
- **<<include>>** Role-Based Authorization Check

**UC-21: Add New Plant**

- Description: Create new plant entry in database
- Preconditions: Admin must be authenticated
- Main Flow: Navigate to admin panel → Click "Add Plant" → Fill form with plant details → Upload images → Upload 3D model → Submit
- Postconditions: New plant entry created and visible to users
- Alternative Flow: Validation errors → Display errors; Duplicate botanical name → Show error
- **<<include>>** Validate Plant Data
- **<<include>>** Upload Media Files

**UC-22: Edit Plant Information**

- Description: Modify existing plant entry
- Preconditions: Admin must be authenticated, plant must exist
- Main Flow: Navigate to plant management → Select plant → Edit details → Save changes
- Postconditions: Plant information updated
- Alternative Flow: Plant not found → Display error; Validation errors → Show errors
- **<<include>>** Validate Plant Data

**UC-23: Delete Plant**

- Description: Remove plant entry from database
- Preconditions: Admin must be authenticated, plant must exist
- Main Flow: Navigate to plant management → Select plant → Click delete → Confirm action → System removes plant
- Postconditions: Plant removed from database and UI
- Alternative Flow: Confirmation cancelled → No action; Plant has dependencies → Warning message
- **<<extend>>** Confirmation Dialog

**UC-24: Upload Plant Images**

- Description: Add or replace plant photographs
- Preconditions: Admin must be authenticated
- Main Flow: Access media management → Select plant → Upload images → Optimize → Save
- Postconditions: Images associated with plant
- Alternative Flow: Invalid file type → Error; File too large → Error
- **<<include>>** Image Validation
- **<<include>>** Image Optimization

**UC-25: Upload 3D Models**

- Description: Add or replace plant 3D models
- Preconditions: Admin must be authenticated, model must be in .glb or .gltf format
- Main Flow: Access media management → Select plant → Upload model file → Validate → Save
- Postconditions: 3D model associated with plant
- Alternative Flow: Invalid format → Error; File corrupted → Error
- **<<include>>** Model Format Validation

**UC-26: Create Quiz Question**

- Description: Add new question to quiz database
- Preconditions: Admin must be authenticated
- Main Flow: Navigate to quiz management → Click "Add Question" → Enter question text → Add options → Mark correct answer → Set difficulty → Save
- Postconditions: New question available for quizzes
- Alternative Flow: Validation error → Display errors
- **<<include>>** Validate Question Data

**UC-27: Edit Quiz Question**

- Description: Modify existing quiz question
- Preconditions: Admin must be authenticated, question must exist
- Main Flow: Navigate to quiz management → Select question → Edit details → Save
- Postconditions: Question updated
- Alternative Flow: Question in use → Warning; Validation error → Show errors

**UC-28: Delete Quiz Question**

- Description: Remove question from database
- Preconditions: Admin must be authenticated, question must exist
- Main Flow: Navigate to quiz management → Select question → Delete → Confirm
- Postconditions: Question removed
- Alternative Flow: Confirmation cancelled → No action
- **<<extend>>** Confirmation Dialog

**UC-29: View User Statistics**

- Description: Access analytics and user metrics
- Preconditions: Admin must be authenticated
- Main Flow: Navigate to admin dashboard → View statistics (total users, active users, popular plants, quiz performance)
- Postconditions: Admin sees platform metrics
- Alternative Flow: Data not available → Display message

**UC-30: Manage User Accounts**

- Description: View and moderate user accounts
- Preconditions: Admin must be authenticated
- Main Flow: Navigate to user management → View user list → Perform actions (view details, deactivate, delete)
- Postconditions: User accounts managed
- Alternative Flow: Action restricted → Display message

### Use Case Relationships

**<<include>> Relationships** (Mandatory, always executed):

- Login **<<include>>** JWT Token Generation
- Bookmark Plant **<<include>>** Authentication Check
- Add Note **<<include>>** Authentication Check
- Take Quiz **<<include>>** Calculate Score
- Take Quiz **<<include>>** Save Quiz Result
- Upload for AI Identification **<<include>>** Call External AI Service
- Add/Edit Plant **<<include>>** Validate Plant Data
- Upload Media **<<include>>** Image Validation

**<<extend>> Relationships** (Optional, conditionally executed):

- Register Account **<<extend>>** Email Validation
- Register Account **<<extend>>** Password Strength Check
- Use AR Viewer **<<extend>>** Camera Permission Request
- Delete Operations **<<extend>>** Confirmation Dialog
- Search Plants **<<extend>>** Apply Filters

**Generalization Relationships**:

- Registered User inherits all Guest User capabilities
- Administrator inherits all Registered User capabilities

### System Boundary

The system boundary encompasses:

- Web application frontend (React.js)
- Backend API (Node.js/Express)
- MongoDB database
- Cloud storage for media files
- Embedded VR tour (Lapentor)

External to the system:

- User's web browser
- External AI service (Plant.id API)
- Cloud hosting providers
- User's camera and AR hardware

This use case model provides a complete functional view of the Herbal Harmony system, ensuring all user interactions and system behaviors are documented and understood for successful implementation.

---

_End of Chapter 1_

**Total Pages: Approximately 8-10 pages when formatted**
