# Keliri Dashboard

A modern web dashboard for visualizing and managing data from external APIs or MongoDB databases. Built with React, TypeScript, and Node.js.

## 🚀 Project Overview

Keliri Dashboard is a full-stack web application that provides a clean, intuitive interface for viewing and managing data. It can connect to external APIs or MongoDB databases and displays the information in an organized, user-friendly format.

### Key Features

- **Real-time Data Visualization**: Connect to external APIs or MongoDB databases
- **Clean User Interface**: Modern, responsive design with dark theme
- **Flexible Data Sources**: Support for both API endpoints and MongoDB connections
- **Filtered Data Display**: Show only relevant information (e.g., names and phone numbers)
- **Live Statistics**: Real-time database/API statistics and metrics
- **Collection Management**: Browse and view different data collections
- **Error Handling**: Robust error handling with user-friendly messages

## 🛠️ Technologies Used

### Frontend
- **React 19.2.4** - Modern UI library for building user interfaces
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite 8.0.0** - Fast build tool and development server
- **CSS3** - Custom styling with modern CSS features
- **Fetch API** - For making HTTP requests to the backend

### Backend
- **Node.js** - JavaScript runtime for server-side development
- **Express.js 4.18.2** - Web framework for building REST APIs
- **MongoDB 6.3.0** - NoSQL database support (optional)
- **CORS 2.8.5** - Cross-origin resource sharing middleware
- **dotenv 16.3.1** - Environment variable management

### Development Tools
- **ESLint** - Code linting and formatting
- **TypeScript ESLint** - TypeScript-specific linting rules
- **Vite Plugin React** - React support for Vite
- **Node --watch** - Auto-restart server during development

## 📁 Project Structure

```
keliri/
├── src/                          # Frontend source code
│   ├── components/
│   │   ├── Dashboard.tsx         # Main dashboard component
│   │   └── Dashboard.css         # Dashboard styling
│   ├── App.tsx                   # Root React component
│   ├── App.css                   # Global styles
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Base CSS styles
├── server/                       # Backend source code
│   ├── server.js                 # Express server and API routes
│   ├── package.json              # Server dependencies
│   └── .env                      # Server environment variables
├── public/                       # Static assets
│   ├── favicon.svg
│   └── icons.svg
├── package.json                  # Frontend dependencies
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd keliri
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

4. **Configure environment variables**
   
   **Frontend (.env):**
   ```env
   VITE_API_URL=http://localhost:8000
   ```
   
   **Backend (server/.env):**
   ```env
   # For API data source
   API_URL=https://your-api-endpoint.com/data
   
   # For MongoDB (optional)
   MONGODB_URI=mongodb://localhost:27017/your-database
   
   # Server configuration
   PORT=8000
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   Server will run on `http://localhost:8000`

2. **Start the frontend development server**
   ```bash
   # In a new terminal, from project root
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

3. **Access the dashboard**
   Open your browser and navigate to `http://localhost:5173`

## 🔧 Configuration

### Data Sources

The dashboard supports two types of data sources:

#### 1. External API
Configure `API_URL` in `server/.env` to point to your API endpoint:
```env
API_URL=https://api.example.com/users
```

#### 2. MongoDB Database
Configure `MONGODB_URI` in `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/mydatabase
# or for MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
```

### Customizing Data Display

To modify what data fields are displayed, edit the `Dashboard.tsx` component:

```typescript
// Example: Show only name and email
<div className="user-field">
  <span className="field-label">Name:</span>
  <span className="field-value">{doc.name || 'N/A'}</span>
</div>
<div className="user-field">
  <span className="field-label">Email:</span>
  <span className="field-value">{doc.email || 'N/A'}</span>
</div>
```

## 📊 API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/health` - Server health check
- `GET /api/collections` - List all available collections
- `GET /api/collections/:name` - Get documents from a specific collection
- `GET /api/stats` - Get database/API statistics

## 🎨 Customization

### Styling
- Modify `src/components/Dashboard.css` for dashboard-specific styles
- Edit `src/App.css` for global application styles
- The project uses a dark theme by default

### Adding New Features
- Add new React components in `src/components/`
- Extend API routes in `server/server.js`
- Update TypeScript types as needed

## 🚀 Deployment

### Frontend Deployment
```bash
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Backend Deployment
```bash
cd server
npm start
# Deploy to your Node.js hosting service
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Connection Error**: Ensure both frontend and backend servers are running
2. **Port Conflicts**: Change ports in `.env` files if needed
3. **CORS Issues**: Backend includes CORS middleware for cross-origin requests
4. **API Connection**: Verify your API URL is accessible and returns valid JSON

### Support

For issues and questions, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using React, TypeScript, and Node.js**
