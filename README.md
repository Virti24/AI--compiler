# AI-Based Online Code Compiler and Recommendation System

A full-stack web application that allows users to compile code in multiple languages (Python, Java, C, C++) and get AI-powered recommendations for code optimization.

## 🚀 Features

- **User Authentication**: Register and login functionality
- **Multi-Language Code Compilation**: Support for Python, Java, C, and C++
- **Real-time Code Execution**: Using Judge0 API for secure code execution
- **AI Code Recommendations**: Powered by Sarvam AI for code analysis and optimization suggestions
- **Code History**: View all previous submissions with detailed results
- **Modern UI**: Dark theme with VS Code-style editor interface
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **Java 17** with **Spring Boot**
- **Spring Data JPA** for database operations
- **MySQL** database
- **Judge0 API** for code execution
- **Sarvam AI API** for code recommendations

### Frontend
- **React** with **Create React App**
- **React Router** for navigation
- **Axios** for API calls
- **CSS** for styling (no external UI libraries)

## 📋 Prerequisites

- **Java 17** or higher
- **Node.js** (v14 or higher)
- **MySQL** database
- **Maven** (for backend)

## 🔧 Installation & Setup

### Backend Setup

1. **Navigate to the project root:**
   ```bash
   cd C:\Users\virti\IdeaProjects\project
   ```

2. **Update MySQL credentials in `src/main/resources/application.properties`:**
   ```properties
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```

3. **Update Sarvam AI API key:**
   ```properties
   sarvam.api.key=your_actual_sarvam_api_key
   ```

4. **Start the backend:**
   ```bash
   .\mvnw.cmd spring-boot:run
   ```
   The backend will run on `http://localhost:8081`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## 🎯 Usage

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | User login |
| POST | `/api/code/submit` | Submit code for compilation |
| GET | `/api/code/history/{userId}` | Get user's submission history |
| GET | `/api/code/{submissionId}` | Get specific submission details |
| POST | `/api/ai/recommend/{submissionId}` | Get AI recommendations |
| GET | `/api/ai/{submissionId}` | Get AI recommendation history |

### Frontend Pages

- **/** or **/dashboard**: User dashboard with statistics
- **/login**: User login page
- **/register**: User registration page
- **/compiler**: Code editor and compiler interface
- **/history**: View submission history
- **/profile**: User profile and statistics

## 🔄 Workflow

1. **Register/Login**: Create account or login
2. **Dashboard**: View statistics and quick actions
3. **Compiler**: Write code, run it, get AI suggestions
4. **History**: Review past submissions
5. **Profile**: View detailed statistics

## 🎨 UI Features

- **Dark Developer Theme**: Modern dark background with cyan accents
- **VS Code-style Editor**: Monospace font, syntax highlighting colors
- **Terminal Output**: Command-line style output display
- **Loading States**: Spinners and status messages
- **Error Handling**: User-friendly error messages
- **Responsive Layout**: Works on all screen sizes

## 🔒 Security Features

- Password validation (minimum 6 characters)
- Email uniqueness validation
- Input sanitization
- CORS configuration
- Secure API endpoints

## 🚀 Deployment

### Backend Deployment
- Build the JAR: `mvn clean package`
- Deploy to any Java application server
- Configure production database settings

### Frontend Deployment
- Build for production: `npm run build`
- Deploy the `build` folder to any static hosting service
- Update API base URL in production

## 📝 Sample Code

The application comes with sample code for each language:

**Python:**
```python
print("Hello from AI Compiler")
```

**Java:**
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from AI Compiler");
    }
}
```

**C:**
```c
#include <stdio.h>
int main() {
    printf("Hello from AI Compiler");
    return 0;
}
```

**C++:**
```cpp
#include <iostream>
using namespace std;
int main() {
    cout << "Hello from AI Compiler";
    return 0;
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Backend Issues
- **Port 8081 already in use**: Kill the process or change port in `application.properties`
- **Database connection failed**: Check MySQL credentials and ensure MySQL is running
- **API key issues**: Verify Judge0 and Sarvam AI API keys

### Frontend Issues
- **API calls failing**: Ensure backend is running on port 8081
- **Build errors**: Run `npm install` to ensure all dependencies are installed
- **Routing issues**: Check that all route paths match the component names

## 📞 Support

For issues or questions, please check the troubleshooting section or create an issue in the repository.
