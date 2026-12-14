# PureFresh Water Purifier Website

Full-stack starter project:
- Frontend: Next.js App Router, TypeScript, Tailwind CSS
- Backend: Java 17, Spring Boot, Spring Web, Spring Data JPA, Validation
- Database: MySQL
- Customer-facing modules only. No admin dashboard or product-management UI.

## Project structure
- `frontend/` — responsive website pages and reusable components
- `backend/` — REST API for products, inquiries, contact messages and blog posts

## Requirements
- Node.js 20+
- Java 17+
- Maven 3.9+
- MySQL 8+

## 1. Configure MySQL
Create a database:
```sql
CREATE DATABASE purefresh_db;
```
Set your database username/password in `backend/src/main/resources/application.properties`
(or override with environment variables `DB_USERNAME` and `DB_PASSWORD`).

## 2. Start the backend
```bash
cd backend
mvn spring-boot:run
```
API runs at `http://localhost:8080`.
Swagger/OpenAPI is not included in this starter.

## 3. Start the frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000`.

Set `NEXT_PUBLIC_API_URL=http://localhost:8080/api` in `frontend/.env.local` if your API runs elsewhere.
A `.env.example` is included.

## API endpoints
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/services`
- `GET /api/industries`
- `GET /api/blog`
- `POST /api/inquiries`
- `POST /api/contact`

The backend seeds sample product/service/industry/blog data on first run.
Inquiry and contact forms save submissions to MySQL.

## Before going live
1. Replace the sample PureFresh brand, phone, email, address, product specs and images with verified company information.
2. Replace sample product pricing and purification claims with accurate approved details.
3. Configure production database credentials and HTTPS.
4. Add CAPTCHA/rate limiting, email/SMS notifications, privacy policy and consent wording.
5. Configure a real domain and production hosting for both applications.
