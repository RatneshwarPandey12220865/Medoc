# Quick Setup Guide

## Prerequisites
- Node.js 16+ installed
- MongoDB running locally or accessible remotely
- Git (for cloning)

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URL=mongodb://127.0.0.1:27017/sample-logistics-db
   JWT_SECRET=your-secret-key-change-in-production
   NODE_ENV=development
   ```

3. **Start the Server**
   ```bash
   # Development mode (auto-restart on changes)
   npm run dev
   
   # Or production mode
   npm start
   ```

4. **Verify Installation**
   - Open http://localhost:3000 in browser
   - Check health: http://localhost:3000/health
   - View API docs: http://localhost:3000/api/docs

## Quick Test Commands

### 1. Register a Hospital
```bash
curl -X POST http://localhost:3000/api/hospitals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "City General Hospital",
    "address": "123 Medical Center Dr, Healthcare City, HC 12345",
    "contactPerson": "Dr. Sarah Johnson",
    "contactPhone": "+1-555-0123",
    "contactEmail": "contact@citygeneral.com"
  }'
```

### 2. Register an Agent
```bash
curl -X POST http://localhost:3000/api/agents/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john.smith@samplelogistics.com",
    "password": "SecurePass123",
    "phoneNumber": "+1-555-0456",
    "employeeId": "AG001",
    "assignedAreas": ["Downtown", "Medical District"]
  }'
```

### 3. Login Agent (Save the token)
```bash
curl -X POST http://localhost:3000/api/agents/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.smith@samplelogistics.com",
    "password": "SecurePass123"
  }'
```

### 4. Add a Sample (Use hospital ID from step 1)
```bash
curl -X POST http://localhost:3000/api/samples \
  -H "Content-Type: application/json" \
  -d '{
    "hospitalId": "HOSPITAL_ID_FROM_STEP_1",
    "patientName": "Jane Doe",
    "patientLocation": "456 Patient Street, Apt 2B",
    "sampleType": "BLOOD",
    "scheduledCollectionTime": "2024-12-15T14:30:00Z",
    "priority": "HIGH",
    "notes": "Fasting blood work required"
  }'
```

### 5. Get Agent Samples (Use token from step 3)
```bash
curl -X GET http://localhost:3000/api/agents/me/samples \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## Core Features Implemented

✅ **Sample Management**
- Add new samples with tracking IDs
- Track samples by tracking ID
- Mark samples as collected
- Report delays with reasons

✅ **Agent System**
- Agent registration and login
- JWT authentication
- Agent profile management
- Sample assignment to agents

✅ **Hospital Management**
- Hospital registration
- Hospital dashboard with statistics
- Sample-hospital relationships

✅ **Advanced Assignment System (Bonus)**
- Auto-assignment based on workload and location
- Assignment recommendations with scoring
- Sample reassignment capabilities
- Comprehensive analytics dashboard

✅ **Database Design**
- Proper entity relationships
- Indexed fields for performance
- Data validation and constraints
- Optimized queries

✅ **Code Quality**
- TypeScript-style JSDoc documentation
- Clear folder structure
- Input validation and sanitization
- Comprehensive error handling
- Security best practices

## API Endpoints Summary

### Samples
- `POST /api/samples` - Add new sample
- `GET /api/samples/tracking/:trackingId` - Track sample
- `PUT /api/samples/:id/collected` - Mark collected
- `PUT /api/samples/:id/delay` - Report delay
- `PUT /api/samples/:id/assign` - Assign to agent

### Agents
- `POST /api/agents/register` - Register agent
- `POST /api/agents/login` - Login
- `GET /api/agents/me/samples` - Get assigned samples
- `GET /api/agents/me/stats` - Get statistics

### Hospitals
- `POST /api/hospitals` - Register hospital
- `GET /api/hospitals` - List hospitals
- `GET /api/hospitals/:id/dashboard` - Hospital dashboard

### Assignment System (Bonus)
- `POST /api/assignments/auto-assign` - Auto-assign samples
- `GET /api/assignments/recommendations/:sampleId` - Get recommendations
- `PUT /api/assignments/reassign/:sampleId` - Reassign sample
- `GET /api/assignments/analytics` - Assignment analytics

## Key Technical Features

1. **Strong Entity Relationships**
   - Hospital ↔ Sample (one-to-many)
   - Agent ↔ Sample (one-to-many)
   - Proper foreign key references with population

2. **Type Safety & Documentation**
   - JSDoc types for all models and functions
   - Input validation with descriptive error messages
   - Consistent API response formats

3. **Intelligent Assignment System**
   - Workload-based assignment
   - Geographic area consideration
   - Performance-based scoring
   - Reassignment capabilities

4. **Security & Scalability**
   - JWT authentication
   - Password hashing with bcrypt
   - Rate limiting headers
   - CORS configuration
   - Environment-based configuration

This implementation goes beyond the basic requirements by providing a production-ready sample logistics system with intelligent assignment capabilities, comprehensive analytics, and excellent code organization.