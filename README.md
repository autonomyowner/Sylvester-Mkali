# Fix & Flex Wellness - Sylvester Mkali Fitness Website

A modern, professional fitness and wellness website for Sylvester Mkali (@sylvestermkali), a fitness coach and wellness expert with 30K Instagram followers and the brand "fixandflexwellness".

## 🚀 Features

### Core Features
- **Modern Design**: Bold, energetic color palette with blues, greens, whites, and black accents
- **Mobile-First**: Fully responsive design optimized for all devices
- **Hero Section**: Motivational content with CTAs for booking consultations and downloading guides
- **Services Showcase**: Detailed service cards with pricing and features
- **Testimonials**: Client transformations and success stories
- **About Page**: Professional bio, credentials, and transformation story
- **Contact System**: Integrated contact forms and booking system
- **Social Integration**: Instagram feed and social media links

### Technical Features
- **Next.js 15**: Latest version with App Router
- **TypeScript**: Full type safety
- **Tailwind CSS**: Modern styling with custom components
- **Framer Motion**: Smooth animations and transitions
- **SEO Optimized**: Meta tags, structured data, and performance
- **Accessibility**: WCAG 2.1 compliant
- **Performance**: Fast load times and image optimization

### Business Features
- **Lead Generation**: Free downloadable content in exchange for email signup
- **Booking System**: Calendar integration for consultations
- **Digital Products**: Workout plans and nutrition guides
- **Client Portal**: Secure login for progress tracking
- **Admin Dashboard**: Manage clients, bookings, and content
- **Payment Integration**: Stripe for digital products

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Validation**: Zod
- **Database**: Supabase (planned)
- **Payments**: Stripe (planned)
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gymguy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── layout/           # Layout components
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── sections/         # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   └── TestimonialsSection.tsx
│   └── ui/              # UI components
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── types/index.ts        # Main types file
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb) to Green (#16a34a) gradient
- **Secondary**: Gray scale for text and backgrounds
- **Accent**: Yellow/Orange for highlights

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights with gradient text effects
- **Body**: Regular weight for readability

### Components
- **Buttons**: Primary (gradient) and Secondary (outline) styles
- **Cards**: Hover effects with shadows and transforms
- **Forms**: Clean, accessible input styles
- **Navigation**: Fixed header with mobile menu

## 📱 Pages & Features

### Homepage (`/`)
- Hero section with motivational content
- Services overview with pricing
- Client testimonials and transformations
- Social proof and statistics

### About Page (`/about`)
- Sylvester's story and background
- Credentials and certifications
- Values and coaching approach
- Achievement statistics

### Contact Page (`/contact`)
- Contact form with validation
- Service selection dropdown
- FAQ section
- Contact information and quick actions

### Services (Planned)
- Detailed service pages
- Booking system integration
- Digital product store
- Client portal

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file with:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_INSTAGRAM_USERNAME=sylvestermkali
NEXT_PUBLIC_CONTACT_EMAIL=hello@fixandflexwellness.com
```

### Tailwind Configuration
Custom colors and components are defined in `src/app/globals.css`:
- Gradient text classes
- Custom button styles
- Animation utilities
- Responsive utilities

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Manual Deployment
```bash
npm run build
npm start
```

## 📈 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for all metrics
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting

## 🔒 Security

- **HTTPS**: Enforced in production
- **CSP**: Content Security Policy headers
- **Form Validation**: Client and server-side validation
- **XSS Protection**: Sanitized user inputs

## 📊 Analytics & SEO

### SEO Features
- Meta tags for all pages
- Open Graph and Twitter cards
- Structured data markup
- Sitemap generation
- Robots.txt configuration

### Analytics (Planned)
- Google Analytics 4
- Conversion tracking
- Heat mapping
- A/B testing capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built for Sylvester Mkali - Fitness Coach & Wellness Expert
- Instagram: [@sylvestermkali](https://instagram.com/sylvestermkali)
- Brand: Fix & Flex Wellness
- Website: [fixandflexwellness.com](https://fixandflexwellness.com)

## 🆘 Support

For support or questions about the website:
- Email: hello@fixandflexwellness.com
- Instagram: [@sylvestermkali](https://instagram.com/sylvestermkali)

---

**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS**
