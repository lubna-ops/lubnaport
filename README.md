# Portfolio Website with Admin Panel

A modern, responsive portfolio website built with Next.js, featuring a public portfolio view and an admin panel for content management.

## Features

### Public Portfolio
- **Hero Section**: Name, title, profile picture, and bio
- **Skills**: Display all technical skills
- **Experience**: Work history with companies, roles, and descriptions
- **Projects**: Showcase of completed projects with LOD levels
- **Education**: Academic background
- **Contact**: Email, phone, location, and LinkedIn

### Admin Panel
- **Secure Login**: JWT-based authentication
- **Dashboard**: Edit all portfolio content through a user-friendly interface
- **Real-time Updates**: Changes are immediately reflected on the public portfolio
- **Protected Routes**: Admin dashboard is only accessible after login

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Authentication**: JWT (JSON Web Tokens with Jose library)
- **Data Storage**: JSON file-based (easily upgradeable to Supabase)
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

```
port/
├── app/
│   ├── admin/
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Admin dashboard with edit interface
│   │   └── page.tsx               # Admin login page
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts    # Login API
│   │   │   └── logout/route.ts   # Logout API
│   │   └── portfolio/route.ts    # Portfolio data API
│   ├── layout.tsx
│   ├── page.tsx                   # Public portfolio page
│   └── globals.css
├── data/
│   ├── portfolio.json             # Portfolio content data
│   └── admin.json                 # Admin credentials
├── lib/
│   ├── auth.ts                    # Authentication utilities
│   └── data.ts                    # Data access layer
├── middleware.ts                  # Route protection
└── next.config.ts

```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd c:\Users\savan\Desktop\port
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

   **Note**: If you encounter SWC compiler issues on Windows, try:
   ```bash
   # Option 1: Clear cache and reinstall
   Remove-Item -Recurse -Force .next, node_modules
   npm install
   npm run dev

   # Option 2: Use Turbopack (experimental)
   npm run dev:turbo
   ```

4. **Open your browser**:
   - Public Portfolio: [http://localhost:3000](http://localhost:3000)
   - Admin Login: [http://localhost:3000/admin](http://localhost:3000/admin)

### Default Admin Credentials

```
Email: admin@portfolio.com
Password: admin123
```

**⚠️ Important**: Change these credentials before deploying to production!

## Usage

### Viewing the Portfolio
Simply navigate to `http://localhost:3000` to view the public portfolio.

### Editing Content

1. Go to `http://localhost:3000/admin`
2. Log in with admin credentials
3. Use the tabbed interface to edit:
   - **Profile**: Name, title, bio, profile picture
   - **Skills**: Add/edit/delete skills
   - **Experience**: Manage work history
   - **Projects**: Add/edit project details
   - **Education**: Update educational background
   - **Contact**: Modify contact information
4. Click "Save Changes" to persist updates
5. Changes are immediately visible on the public portfolio

## Data Management

### Current Setup (JSON)
The application currently uses JSON files for data storage:
- `data/portfolio.json`: All portfolio content
- `data/admin.json`: Admin credentials

### Upgrading to Supabase

To use Supabase instead of JSON files:

1. **Install Supabase client**:
   ```bash
   npm install @supabase/supabase-js
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com)

3. **Create tables**:
   ```sql
   -- Profile table
   CREATE TABLE profile (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     name TEXT,
     title TEXT,
     profile_picture TEXT,
     bio TEXT
   );

   -- Skills table
   CREATE TABLE skills (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     name TEXT
   );

   -- Experience, Projects, Education tables...
   -- (Create similar tables based on the data structure)
   ```

4. **Update `lib/data.ts`** to use Supabase client instead of file system

## Customization

###  Styling
- Modify `app/globals.css` for global styles
- Tailwind classes can be adjusted in component files
- Theme colors are primarily blue - change in component files

### Authentication
- Current implementation uses simple password check
- For production, implement bcrypt password hashing:
  ```bash
  npm install bcryptjs @types/bcryptjs
  ```
  Then update `app/api/auth/login/route.ts` to use bcrypt.compare()

### Adding New Sections
1. Update the data structure in `data/portfolio.json`
2. Update TypeScript interfaces in `lib/data.ts`
3. Add UI in `app/page.tsx` for public view
4. Add edit form in `app/admin/dashboard/page.tsx`

## Deployment

### Deploying to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Set environment variables**:
   ```bash
   vercel env add JWT_SECRET
   ```
   Enter a strong, random secret key

### Deploying to Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

Make sure to:
- Set `JWT_SECRET` environment variable
- Update admin credentials for production
- Configure proper CORS if needed

## Security Considerations

1. **Change default admin credentials** before deployment
2. **Set a strong JWT_SECRET** environment variable
3. **Use HTTPS** in production
4. **Implement rate limiting** for login attempts
5. **Use bcrypt** for password hashing
6. **Add CSRF protection** for forms
7. **Implement proper session management**

## Troubleshooting

### SWC Compiler Issues (Windows)
If you see errors about `@next/swc-win32-x64-msvc.node`:
- Run `npm run build` to see if build works
- Try using WSL (Windows Subsystem for Linux)
- Use Node.js LTS version
- Clear cache: `Remove-Item -Recurse -Force .next`

### Port Already in Use
```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Data Not Updating
- Check browser console for errors
- Ensure you're logged in to admin panel
- Verify `data/portfolio.json` has write permissions

## Future Enhancements

- [ ] Image upload functionality
- [ ] Database migration to Supabase/PostgreSQL
- [ ] Email contact form
- [ ] Blog section
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Analytics integration
- [ ] SEO improvements
- [ ] Downloadable PDF resume

## License

MIT License - feel free to use this project for your own portfolio!

## Support

For issues or questions, please check:
1. This README
2. Next.js documentation: https://nextjs.org/docs
3. Tailwind CSS documentation: https://tailwindcss.com/docs

---

Built with ❤️ using Next.js and Tailwind CSS
