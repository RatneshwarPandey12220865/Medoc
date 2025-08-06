# Sample Logistics Backend API

A comprehensive backend system for managing sample collection logistics between hospitals and laboratories. This API handles the complete lifecycle of sample collection, from scheduling pickups to tracking collections, with support for agent management and intelligent assignment systems.

## 🚀 Features

### Core Features
- **Sample Management**: Add, track, and manage biological samples
- **Agent Management**: Register agents, manage authentication, and track performance
- **Collection Tracking**: Mark samples as collected with location and time stamps
- **Delay Reporting**: Report and track collection delays with reasons
- **Hospital Management**: Register and manage hospital information

### Advanced Features
- **Intelligent Assignment System**: Auto-assign samples to agents based on workload and location
- **Assignment Recommendations**: AI-powered recommendations for optimal agent assignments
- **Real-time Analytics**: Comprehensive dashboards and performance metrics
- **Sample Reassignment**: Flexible reassignment with reason tracking
- **Authentication & Authorization**: JWT-based secure authentication

## 📋 Requirements

- Node.js 16+ 
- MongoDB 4.4+
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sample-logistics-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URL=mongodb://127.0.0.1:27017/sample-logistics-db
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Documentation

The API is self-documenting. Once the server is running, visit:
- **API Documentation**: `http://localhost:3000/api/docs`
- **Health Check**: `http://localhost:3000/health`

## 🔧 API Endpoints

### Sample Management
```
POST   /api/samples                    # Add new sample
GET    /api/samples/tracking/:id       # Track sample by ID
PUT    /api/samples/:id/assign         # Assign sample to agent
PUT    /api/samples/:id/collected      # Mark sample as collected
PUT    /api/samples/:id/delay          # Report collection delay
```

### Agent Management
```
POST   /api/agents/register            # Register new agent
POST   /api/agents/login              # Agent authentication
GET    /api/agents/me                 # Get agent profile
PUT    /api/agents/me                 # Update agent profile
GET    /api/agents/me/samples         # Get assigned samples
GET    /api/agents/me/stats           # Get agent statistics
PUT    /api/agents/me/samples/:id/status # Update sample status
```

### Hospital Management
```
POST   /api/hospitals                 # Register hospital
GET    /api/hospitals                 # Get all hospitals
GET    /api/hospitals/:id             # Get hospital details
PUT    /api/hospitals/:id             # Update hospital
GET    /api/hospitals/:id/dashboard   # Hospital dashboard
```

### Assignment System (Bonus Feature)
```
POST   /api/assignments/auto-assign            # Auto-assign samples
GET    /api/assignments/recommendations/:id    # Get assignment recommendations
PUT    /api/assignments/reassign/:id           # Reassign sample
GET    /api/assignments/analytics              # Assignment analytics
```

## 🗄️ Database Schema

### Sample Schema
```javascript
{
  hospital: ObjectId,           // Reference to Hospital
  agent: ObjectId,             // Reference to Agent (optional)
  patientName: String,         // Patient name
  patientLocation: String,     // Patient address
  sampleType: Enum,           // BLOOD, URINE, STOOL, etc.
  scheduledCollectionTime: Date,
  actualCollectionTime: Date,
  status: Enum,               // PENDING, ASSIGNED, COLLECTED, etc.
  priority: Enum,             // LOW, MEDIUM, HIGH, URGENT
  trackingId: String,         // Unique tracking identifier
  location: {                 // GPS coordinates
    latitude: Number,
    longitude: Number
  },
  notes: String,
  delayReason: String
}
```

### Agent Schema
```javascript
{
  name: String,
  email: String,              // Unique
  password: String,           // Hashed
  phoneNumber: String,
  employeeId: String,         // Unique
  isActive: Boolean,
  assignedAreas: [String],    // Geographic areas
  lastActive: Date
}
```

### Hospital Schema
```javascript
{
  name: String,
  address: String,
  contactPerson: String,
  contactPhone: String,
  contactEmail: String,
  isActive: Boolean
}
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. 

1. **Register/Login** as an agent to get a token
2. **Include the token** in the Authorization header:
   ```
   Authorization: Bearer <your-jwt-token>
   ```

## 📱 Usage Examples

### 1. Register a Hospital
```bash
curl -X POST http://localhost:3000/api/hospitals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "General Hospital",
    "address": "123 Medical Street, Healthcare City",
    "contactPerson": "Dr. Smith",
    "contactPhone": "+1-555-0123",
    "contactEmail": "contact@generalhospital.com"
  }'
```

### 2. Add a Sample
```bash
curl -X POST http://localhost:3000/api/samples \
  -H "Content-Type: application/json" \
  -d '{
    "hospitalId": "hospital_id_here",
    "patientName": "John Doe",
    "patientLocation": "456 Patient Street",
    "sampleType": "BLOOD",
    "scheduledCollectionTime": "2024-01-15T10:00:00Z",
    "priority": "HIGH"
  }'
```

### 3. Agent Login
```bash
curl -X POST http://localhost:3000/api/agents/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "agent@example.com",
    "password": "password123"
  }'
```

### 4. Get Assigned Samples
```bash
curl -X GET http://localhost:3000/api/agents/me/samples \
  -H "Authorization: Bearer your_jwt_token_here"
```

### 5. Mark Sample as Collected
```bash
curl -X PUT http://localhost:3000/api/samples/sample_id/collected \
  -H "Authorization: Bearer your_jwt_token_here" \
  -H "Content-Type: application/json" \
  -d '{
    "notes": "Sample collected successfully",
    "actualLocation": {
      "latitude": 40.7128,
      "longitude": -74.0060
    }
  }'
```

## 🚀 Advanced Features

### Auto-Assignment System
The system can automatically assign pending samples to available agents based on:
- Agent workload and availability
- Geographic proximity (assigned areas)
- Agent performance metrics
- Sample priority levels

### Assignment Recommendations
Get intelligent recommendations for sample assignments considering:
- Agent collection rates
- Current workload
- Geographic relevance
- Recent activity levels

### Analytics Dashboard
Comprehensive analytics including:
- Agent performance metrics
- Collection rate statistics
- Delay analysis
- Workload distribution

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 3000)
- `MONGODB_URL`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `NODE_ENV`: Environment (development/production)

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Security headers

## 🧪 Testing

The API can be tested using tools like:
- **Postman**: Import the collection from the `/api/docs` endpoint
- **curl**: Use the examples provided above
- **Frontend Applications**: Use the provided endpoints

## 📊 Monitoring

- **Health Check**: `GET /health` for service status
- **Logs**: Console logging with timestamps
- **Error Handling**: Comprehensive error responses
- **Performance Metrics**: Available through analytics endpoints

## 🚀 Deployment

### Production Considerations
1. Use a strong `JWT_SECRET`
2. Set up proper MongoDB security
3. Configure CORS for your domain
4. Set up HTTPS
5. Use environment variables for all configuration
6. Set up monitoring and logging
7. Configure rate limiting
8. Set up backup strategies

### Docker Deployment (Optional)
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Check the API documentation at `/api/docs`
- Review the health endpoint at `/health`
- Check server logs for detailed error information

## 🔮 Future Enhancements

- **Real-time Notifications**: WebSocket support for real-time updates
- **Route Optimization**: Optimize agent routes for multiple collections
- **Mobile App Support**: Enhanced API for mobile applications
- **Integration APIs**: Third-party lab system integrations
- **Advanced Analytics**: Machine learning for predictive analytics
- **Multi-tenant Support**: Support for multiple lab networks
