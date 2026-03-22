# GitHub Pages Setup Instructions

Your static frontend has been successfully built and pushed to: https://github.com/Auerlian/Uooble.git

## Enable GitHub Pages

Follow these steps to make your site live:

1. Go to your repository: https://github.com/Auerlian/Uooble
2. Click on **Settings** (top right)
3. In the left sidebar, click on **Pages**
4. Under "Build and deployment":
   - **Source**: Select "Deploy from a branch"
   - **Branch**: Select "main"
   - **Folder**: Select "/docs"
5. Click **Save**

## Access Your Site

After a few minutes, your site will be available at:
**https://auerlian.github.io/Uooble/**

## Important Notes

⚠️ **This is a STATIC frontend only** - it will NOT have working backend features:

### What WILL work:

- ✅ UI/Layout display
- ✅ Navigation between pages
- ✅ Static content viewing
- ✅ CSS styling and animations

### What WON'T work:

- ❌ User login/authentication
- ❌ Data fetching from APIs
- ❌ Database operations
- ❌ Form submissions
- ❌ Any backend functionality

### Why?

GitHub Pages only serves static HTML/CSS/JavaScript files. It cannot run:

- Java/Spring Boot backend
- Database servers
- API endpoints

## To Get Full Functionality

To run the complete application with all features working, you need to:

1. **Deploy the backend** to a service like:

   - Heroku (free tier available)
   - Railway (free tier available)
   - Render (free tier available)
   - AWS/Azure/Google Cloud

2. **Update the frontend** to point to your deployed backend API

3. **Or run locally** using:
   ```bash
   ./mvnw spring-boot:run
   ```
   Then access at http://localhost:8080

## Files Included

- `/docs` folder contains the production build
- `pom.xml` updated to support Java 25
- `.nojekyll` file to ensure GitHub Pages serves all files correctly

## Build Information

- Built with Angular 18.2.9
- Base href set to `/Uooble/`
- Production optimized and minified
- Total size: ~331 KB (initial) + lazy-loaded chunks
