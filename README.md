# Smart Inventory & Stock Prediction System

An enterprise-grade inventory management platform designed for pharmacies, supermarkets, and retail warehouses. Manage products, track stock movements, monitor expiry dates, process sales, manage suppliers, and generate demand-based stock predictions through a modern web dashboard.

## 🚀 Live Demo

- **Frontend:** https://smart-inventory-systemmm.netlify.app
- **Backend API:** https://inventory-system-ia5b.onrender.com
- **API Documentation:** https://inventory-system-ia5b.onrender.com/docs
- **Health Check:** https://inventory-system-ia5b.onrender.com/health

## ✨ Features

### 🔐 Authentication & Authorization
- Secure user registration and login.
- JWT access and refresh token authentication.
- Role-based access control (RBAC).
- Protected API endpoints.
- Password hashing and secure authentication.

### 📦 Product & Category Management
- Create, update, and delete products.
- Organize products into categories.
- Upload product images.
- Track product information and pricing.

### 📊 Inventory & Stock Management
- Real-time stock tracking.
- Receive, issue, and adjust stock.
- Configure minimum and maximum stock thresholds.
- Track inventory movements.
- Monitor low-stock products.

### 🛒 Purchases & Supplier Management
- Manage supplier information.
- Create and manage purchase orders.
- Receive purchase orders.
- Track supplier performance.

### 💰 Sales & Invoicing
- Process sales transactions.
- Generate invoices.
- View sales history.
- Track sales summaries.
- Cancel sales when required.

### ⏰ Expiry Management
- Track product batch expiry dates.
- Monitor expired and near-expiry products.
- Manage batch disposal.
- Track expiry notifications.

### 📈 Stock Prediction & Business Intelligence
- Identify fast-moving products.
- Identify slow-moving products.
- Generate reorder recommendations.
- Forecast next-month demand.
- Analyze inventory performance.

### 🔎 Global Search
- Search across inventory and business data.
- Quickly locate relevant records.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | SQLite, PostgreSQL support |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Authentication | JWT, OAuth2, bcrypt |
| API | REST API |
| Deployment | Netlify, Render |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

```text
Smart-Inventory-System/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   ├── models/
│   │   ├── repository/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── config.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── .env
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Ajaykumar995/Inventory-system.git

cd Inventory-system
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
APP_NAME=Smart Inventory & Stock Prediction System
APP_VERSION=1.0.0

DEBUG=true
ENVIRONMENT=development

DATABASE_URL=sqlite:///./inventory.db

SECRET_KEY=your-secure-random-secret-key
ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

SEED_DEMO_DATA=true
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🌐 Deployment

### Frontend – Netlify

- Connect the GitHub repository to Netlify.
- Set the base directory to `frontend`.
- Build command: `npm run build`.
- Publish directory: `dist`.
- Configure the production environment variable:

```env
VITE_API_URL=https://inventory-system-ia5b.onrender.com
```

### Backend – Render

- Connect the GitHub repository to Render.
- Set the root directory to `backend`.
- Build command:

```bash
pip install -r requirements.txt
```

- Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Configure production environment variables, including:

```env
ENVIRONMENT=production
DEBUG=false
SECRET_KEY=your-strong-production-secret
CORS_ORIGINS=https://smart-inventory-systemmm.netlify.app
```

Configure a persistent database for production use. SQLite on an ephemeral deployment filesystem is not suitable for reliable long-term data storage.

## 🔗 API Endpoints

All application endpoints are grouped under `/api/v1`.

| Module | Endpoint |
|---|---|
| Authentication | `/api/v1/auth` |
| Catalog | `/api/v1/catalog` |
| Inventory | `/api/v1/inventory` |
| Purchases | `/api/v1/purchases` |
| Sales | `/api/v1/sales` |
| Expiry | `/api/v1/expiry` |
| Prediction | `/api/v1/prediction` |
| Search | `/api/v1/search` |
| Health | `/health` |

Explore all available endpoints through the interactive Swagger documentation:

https://inventory-system-ia5b.onrender.com/docs

## 🔒 Security

- JWT-based authentication.
- Password hashing.
- Role-based authorization.
- Environment-based configuration.
- CORS restrictions.
- Protected API routes.
- Secrets and credentials stored outside source code.

**Important:** Never commit `.env` files, database credentials, or production secrets to GitHub.

## 👨‍💻 Author

**Ajaykumar Polepalli**

- GitHub: https://github.com/Ajaykumar995
- LinkedIn: https://www.linkedin.com/in/ajaykumar-polepalli/
- Portfolio: https://simpleportfoliioo.netlify.app/

## 📄 License

This project is developed for educational and portfolio purposes. Add an appropriate open-source license if you intend to distribute it under specific reuse terms.

---

⭐ If you find this project interesting, consider giving the repository a star!
