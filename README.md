# Portfolio Website

A modern, responsive portfolio website built with Node.js, Express, and MongoDB. This project showcases a full-stack application with dynamic project management, contact form functionality, and beautiful UI/UX design.

## Features

- **Modern Design**: Clean, responsive design with smooth animations and interactions
- **Project Showcase**: Dynamic project display with filtering capabilities
- **Contact Form**: Functional contact form with data persistence
- **Skills Section**: Organized display of technical skills and technologies
- **About Section**: Personal information and statistics
- **Mobile Responsive**: Fully responsive design for all devices
- **Smooth Animations**: Parallax effects, typing animations, and scroll animations
- **RESTful API**: Backend API for projects and contact management

## Tech Stack

### Frontend
- HTML5
- CSS3 (with modern features like Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- Font Awesome for icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS for cross-origin requests

### Development Tools
- Nodemon for development
- Environment variables with dotenv

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed and running locally)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/portfolio
   PORT=3000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system:
   ```bash
   # For Windows
   net start MongoDB

   # For macOS/Linux
   sudo systemctl start mongod
   ```

5. **Run the application**
   ```bash
   # For development with auto-reload
   npm run dev

   # For production
   npm start
   ```

6. **Access the application**
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `POST /api/projects` - Create a new project

### Contact
- `POST /api/contact` - Submit contact form

### Project Schema
```javascript
{
  title: String (required),
  description: String (required),
  technologies: [String],
  imageUrl: String,
  projectUrl: String,
  githubUrl: String,
  featured: Boolean (default: false),
  createdAt: Date (default: Date.now)
}
```

## Project Structure

```
portfolio-website/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── index.html
├── node_modules/
├── .env
├── package.json
├── README.md
└── server.js
```

## Features in Detail

### 1. Hero Section
- Animated typing effect
- Parallax scrolling
- Social media links
- Call-to-action buttons

### 2. About Section
- Personal information
- Statistics display
- Professional summary

### 3. Skills Section
- Categorized skills display
- Technology icons
- Hover effects

### 4. Projects Section
- Dynamic project loading
- Filter functionality
- Project cards with images
- Live demo and GitHub links
- Technology tags

### 5. Contact Section
- Functional contact form
- Form validation
- Success/error notifications
- Contact information display

### 6. Responsive Design
- Mobile-first approach
- Hamburger menu for mobile
- Flexible grid layouts
- Touch-friendly interactions

## Customization

### Adding Your Information

1. **Update Personal Details**: Edit `public/index.html` to change:
   - Your name in the navigation and hero section
   - Contact information
   - Social media links
   - About section content

2. **Add Your Projects**: Use the API to add projects:
   ```bash
   curl -X POST http://localhost:3000/api/projects \
   -H "Content-Type: application/json" \
   -d '{
     "title": "Your Project",
     "description": "Project description",
     "technologies": ["React", "Node.js"],
     "imageUrl": "image-url",
     "projectUrl": "live-demo-url",
     "githubUrl": "github-url",
     "featured": true
   }'
   ```

3. **Customize Styles**: Modify `public/css/style.css` to:
   - Change color scheme
   - Adjust typography
   - Modify animations
   - Update layout

### Environment Configuration

For production deployment, update your `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
PORT=80
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## Deployment

### Heroku
1. Install Heroku CLI
2. Login to Heroku: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables: `heroku config:set MONGODB_URI=your-mongodb-uri`
5. Deploy: `git push heroku main`

### Netlify (Frontend Only)
1. Build the frontend
2. Deploy `public` folder to Netlify
3. Configure API endpoints

### Vercel
1. Install Vercel CLI
2. Run: `vercel`
3. Follow the prompts

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section below
2. Create an issue in the repository
3. Contact through the form on the website

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify MongoDB is accessible on the specified port

### Port Already in Use
- Change the PORT in `.env` file
- Kill the process using the port: `netstat -ano | findstr :3000`

### Styles Not Loading
- Check file paths in `index.html`
- Ensure CSS file exists in the correct location
- Check browser console for errors

### Images Not Displaying
- Verify image URLs are correct
- Check image formats are supported
- Ensure images are accessible

## Future Enhancements

- [ ] Admin panel for project management
- [ ] Blog functionality
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] PWA features
- [ ] Advanced animations
- [ ] Testimonials section
- [ ] Newsletter subscription
