# Review Site Backend

A Strapi-based backend for a movie review website.

## 🚀 Features

- **Movie Reviews API**: Create, read, update, and delete movie reviews
- **Rating System**: 1-5 star rating system for movies
- **Content Management**: Easy-to-use Strapi admin panel
- **RESTful API**: Standard REST endpoints for frontend integration

## 📋 Review Schema

Each review contains:
- **Title**: Movie title (required)
- **Full Review**: Detailed review text
- **Rating**: 1-5 star rating (min: 1, max: 5)
- **Draft/Publish**: Built-in draft and publish workflow

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/1amanpreetkaur/review-site-backend.git
cd review-site-backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run develop
```

4. Open your browser and navigate to `http://localhost:1337/admin` to access the Strapi admin panel.

## 📚 API Endpoints

- `GET /api/reviews` - Get all published reviews
- `GET /api/reviews/:id` - Get a specific review
- `POST /api/reviews` - Create a new review (requires authentication)
- `PUT /api/reviews/:id` - Update a review (requires authentication)
- `DELETE /api/reviews/:id` - Delete a review (requires authentication)

## 🎯 Usage

1. First time setup: Create your admin account at `http://localhost:1337/admin`
2. Use the Content Manager to add movie reviews
3. Publish reviews to make them available via API
4. Access your API at `http://localhost:1337/api/reviews`

## 🏗️ Built With

- [Strapi](https://strapi.io/) - Headless CMS
- [Node.js](https://nodejs.org/) - Runtime environment
- [SQLite](https://www.sqlite.org/) - Database

## 📝 Environment Variables

The application uses secure random keys for:
- `APP_KEYS` - Application encryption keys
- `API_TOKEN_SALT` - API token salt
- `ADMIN_JWT_SECRET` - Admin JWT secret
- `TRANSFER_TOKEN_SALT` - Transfer token salt

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

   👩‍🎓 Student Info
Name: Amanpreet Kaur
Course: MTM6407 – Web Development IV
Assignment: Headless CMS Review Site
Professor: Mervat Mustafa
Semester: Summer 2025

## 📄 License

This project is open source and available under the (LICENSE).
