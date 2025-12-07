// Create .env file template
export const ENV_TEMPLATE = `
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/retail-sales

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this

# API Configuration
API_BASE_URL=http://localhost:5000/api
FRONTEND_URL=http://localhost:5173

# Email Configuration (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# File Upload Configuration (optional)
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
`;

// Create sample environment check
export const checkEnvironment = () => {
  const requiredEnvVars = [
    'PORT',
    'NODE_ENV',
    'MONGODB_URI'
  ];

  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

  if (missingVars.length > 0) {
    console.warn(`Missing environment variables: ${missingVars.join(', ')}`);
  }
};
