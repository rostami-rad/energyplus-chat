# EnergyPlus Chat - Building Energy Simulation Interface

A fullstack web application that provides an intuitive chat interface for running EnergyPlus building energy simulations. Users can interact with the system through natural language to run simulations and view energy consumption results.

## 🚀 Features

- **Chat Interface**: Natural language interaction for running simulations
- **EnergyPlus Integration**: Runs building energy simulations using Eppy library
- **Real-time Results**: Displays energy consumption data with visual breakdowns
- **Professional UI**: Clean, modern interface built with Next.js and Tailwind CSS
- **REST API**: Django backend with comprehensive API endpoints
- **Error Handling**: Robust error handling and user feedback

## 🏗️ Architecture

```
Frontend (Next.js) ←→ Backend (Django) ←→ EnergyPlus (Eppy)
     Chat UI              REST API          Simulation Engine
```

## 📋 Prerequisites

- Python 3.11+
- Node.js 20+
- UV package manager
- pnpm package manager

## 🛠️ Installation & Setup

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd energyplus-chat/backend
   ```

2. **Activate virtual environment**:
   ```bash
   .venv\Scripts\activate  # Windows
   # or
   source .venv/bin/activate  # Linux/Mac
   ```

3. **Install dependencies**:
   ```bash
   uv pip install -r requirements.txt
   ```

4. **Run migrations**:
   ```bash
   python manage.py migrate
   ```

5. **Start Django server**:
   ```bash
   python manage.py runserver
   ```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd energyplus-chat/frontend
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start development server**:
   ```bash
   pnpm dev
   ```

The frontend will be available at `http://localhost:3000`

## 🔧 API Endpoints

### Main Simulation Endpoint

**POST** `/api/simulation/run/`

Run an EnergyPlus simulation.

**Request Body**:
```json
{
  "message": "Run simulation for small office building",
  "idf_content": "Version,\n24.1;\n..." (optional)
}
```

**Response**:
```json
{
  "simulation_id": "abc12345",
  "status": "success",
  "message": "Simulation completed successfully",
  "results": {
    "total_energy": 45000.0,
    "energy_by_type": {
      "lighting": 9000.0,
      "equipment": 6000.0,
      "cooling": 18000.0,
      "heating": 12000.0
    },
    "building_info": {
      "zones": 1,
      "zone_area": 100.0,
      "lighting_power": 10.0,
      "equipment_power": 5.0
    }
  },
  "output_files": [
    "/simulations/outputs/abc12345/eplustbl.csv",
    "/simulations/outputs/abc12345/eplustbl.html"
  ]
}
```

### Additional Endpoints

- **GET** `/api/simulation/history/` - Get simulation history
- **GET** `/api/simulation/{id}/status/` - Get simulation status
- **POST** `/api/simulation/cleanup/` - Clean up old simulations
- **GET** `/api/health/` - Health check endpoint

## 💻 Usage

1. **Open the application**: Navigate to `http://localhost:3000`
2. **Start chatting**: Type a message like "Run simulation for a small office building"
3. **View results**: The system will display energy consumption data with visual breakdowns
4. **Continue chatting**: Ask follow-up questions or run additional simulations

## 🎨 User Interface

The application features a clean, modern chat interface with:

- **Message bubbles**: Clear distinction between user and assistant messages
- **Loading states**: Visual feedback during simulation execution
- **Results visualization**: Structured display of energy consumption data
- **Responsive design**: Works on desktop and mobile devices
- **Professional styling**: Built with Tailwind CSS

## 🔬 Technical Details

### Backend (Django)

- **Framework**: Django 5.2.7 with Django REST Framework
- **EnergyPlus Integration**: Eppy library for IDF file processing
- **Database**: SQLite for simplicity
- **CORS**: Configured for frontend communication
- **File Management**: Organized simulation input/output directories

### Frontend (Next.js)

- **Framework**: Next.js 16.0.0 with React 19.2.0
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Lucide React for consistent iconography
- **TypeScript**: Full type safety throughout the application
- **State Management**: React hooks for local state

### EnergyPlus Integration

- **Library**: Eppy for Python-based EnergyPlus integration
- **IDF Files**: Default building models for simulation
- **Output Parsing**: Structured data extraction from simulation results
- **Mock Data**: Fallback data for demonstration purposes

## 📁 Project Structure

```
energyplus-chat/
├── backend/
│   ├── config/                 # Django settings
│   ├── energyplus_api/         # API app
│   │   ├── services.py         # EnergyPlus service
│   │   ├── views.py            # API views
│   │   ├── serializers.py      # Data serializers
│   │   └── urls.py             # URL patterns
│   ├── simulations/            # Simulation files
│   │   ├── inputs/             # IDF input files
│   │   └── outputs/            # Simulation outputs
│   ├── manage.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   └── app/
    │       ├── page.tsx        # Main chat interface
    │       ├── layout.tsx       # App layout
    │       └── globals.css      # Global styles
    ├── package.json
    └── next.config.ts
```

## 🧪 Testing

### Manual Testing

1. **Backend API**:
   ```bash
   curl -X POST http://localhost:8000/api/simulation/run/ \
     -H "Content-Type: application/json" \
     -d '{"message": "Run simulation for office building"}'
   ```

2. **Frontend**: Open `http://localhost:3000` and test the chat interface

3. **Integration**: Verify end-to-end flow from frontend to backend

### Health Checks

- **Backend**: `http://localhost:8000/api/health/`
- **Frontend**: `http://localhost:3000`

## 🚀 Deployment

### Development
Both servers run locally for development:
- Backend: `http://localhost:8000`
- Frontend: `http://localhost:3000`

### Production Considerations
- Configure proper CORS settings
- Set up production database (PostgreSQL)
- Implement proper logging
- Add authentication if needed
- Set up static file serving
- Configure environment variables

## 🔧 Configuration

### Backend Settings
Key settings in `config/settings.py`:
- `CORS_ALLOWED_ORIGINS`: Frontend URLs
- `SIMULATIONS_DIR`: Simulation file directory
- `REST_FRAMEWORK`: API configuration

### Frontend Configuration
- API base URL: `http://localhost:8000/api/`
- CORS enabled for backend communication

## 📚 Dependencies

### Backend
- Django 5.2.7
- Django REST Framework 3.16.1
- django-cors-headers 4.9.0
- eppy 0.5.63 (EnergyPlus Python library)

### Frontend
- Next.js 16.0.0
- React 19.2.0
- Tailwind CSS 4.1.16
- lucide-react 0.548.0
- TypeScript 5.9.3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of a technical assessment and is for demonstration purposes.

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend CORS settings include frontend URL
2. **EnergyPlus Errors**: Check that Eppy library is properly installed
3. **Port Conflicts**: Ensure ports 8000 and 3000 are available
4. **File Permissions**: Check simulation directory permissions

### Debug Mode

Enable Django debug mode in `settings.py`:
```python
DEBUG = True
```

## 📞 Support

For technical support or questions about this implementation, please refer to the project documentation or contact the development team.

---

**Built with ❤️ using Django, Next.js, and EnergyPlus**

