# SocialHub

A professional, full-fledged multi-page web application that analyzes and improves social media privacy using advanced privacy risk assessment algorithms.

## 🚀 Features

### Core Functionality
- **Privacy Analysis Engine**: Advanced Regex and NLP-based detection of sensitive information
- **Privacy Score Calculator**: 0-100 scoring system for privacy risk assessment
- **Real-time Analysis**: Instant feedback on privacy risks in social media content
- **Comprehensive Reporting**: Detailed analysis results with actionable insights

### User Experience
- **Responsive Design**: Fully responsive across all devices
- **Dark Mode**: Toggle between light and dark themes
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Progressive Web App**: Fast loading and offline capabilities

### Analysis Capabilities
- **Email Detection**: Identifies exposed email addresses
- **Phone Number Detection**: Finds phone numbers in content
- **Address Recognition**: Detects home and work addresses
- **Financial Information**: Identifies credit cards, SSNs, and bank details
- **Personal Information**: Detects dates of birth, personal details
- **Location Data**: Identifies GPS coordinates and location tags
- **Contextual Analysis**: NLP-based detection of sensitive topics

### Data Visualization
- **Interactive Charts**: Chart.js powered visualizations
- **Risk Distribution**: Visual breakdown of risk categories
- **Historical Trends**: Track privacy improvements over time
- **Export Options**: PDF reports and data export

## 📁 Project Structure

```
socialhub/
├── index.html              # Landing page
├── auth.html               # Authentication page
├── dashboard.html          # User dashboard
├── analyzer.html           # Privacy analysis interface
├── results.html            # Analysis results display
├── recommendations.html    # Privacy recommendations
├── about.html             # About and contact page
├── css/
│   ├── main.css           # Global styles and design system
│   ├── landing.css        # Landing page styles
│   ├── auth.css           # Authentication styles
│   ├── dashboard.css      # Dashboard styles
│   ├── analyzer.css       # Analyzer interface styles
│   ├── results.css        # Results page styles
│   ├── recommendations.css # Recommendations styles
│   └── about.css          # About page styles
├── js/
│   ├── config.js          # Firebase and app configuration
│   ├── main.js            # Core utilities and global functions
│   ├── theme.js           # Dark mode and theme management
│   ├── auth.js            # Authentication system
│   ├── privacy-engine.js  # Privacy analysis algorithms
│   ├── analyzer.js        # Analysis interface logic
│   ├── results.js         # Results display and export
│   ├── recommendations.js # Recommendations system
│   ├── dashboard.js       # Dashboard functionality
│   └── about.js           # About page interactions
├── firebase.json          # Firebase hosting configuration
├── firestore.rules        # Firestore security rules
├── firestore.indexes.json # Firestore database indexes
├── package.json           # Project dependencies
└── README.md              # Project documentation
```

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Modern JavaScript features
- **Chart.js**: Data visualization and charts
- **Font Awesome**: Icon library
- **Google Fonts**: Typography (Inter font family)

### Backend & Services
- **Firebase Authentication**: User management and security
- **Firestore**: NoSQL database for analysis history
- **Firebase Hosting**: Static site hosting and deployment

### Libraries & Tools
- **jsPDF**: PDF generation for reports
- **Regex**: Pattern matching for sensitive data
- **LocalStorage**: Client-side data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Firebase CLI
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd socialhub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   ```bash
   # Install Firebase CLI if not already installed
   npm install -g firebase-tools
   
   # Login to Firebase
   firebase login
   
   # Initialize Firebase project
   firebase init
   ```

4. **Configure Firebase**
   - Update `js/config.js` with your Firebase configuration
   - Replace placeholder values with your actual Firebase project details

5. **Local Development**
   ```bash
   # Start local development server
   firebase serve
   ```

6. **Deploy to Firebase Hosting**
   ```bash
   firebase deploy
   ```

## 🔧 Configuration

### Firebase Configuration
Update the Firebase configuration in `js/config.js`:

```javascript
const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};
```

### Privacy Analysis Settings
Customize analysis parameters in `js/privacy-engine.js`:
- Risk detection patterns
- Scoring weights
- Analysis thresholds
- Custom risk categories

## 📊 Privacy Analysis Engine

### Detection Patterns
- **Email Addresses**: RFC-compliant email regex
- **Phone Numbers**: International and US format detection
- **Social Security Numbers**: US SSN pattern matching
- **Credit Cards**: Major card provider patterns
- **Addresses**: Street address pattern recognition
- **Dates**: Multiple date format detection

### Scoring Algorithm
- **Base Score**: 100 (perfect privacy)
- **Risk Weights**: Configurable per risk type
- **Contextual Analysis**: NLP-based content understanding
- **Normalization**: Score adjusted for content length

### Risk Categories
- **Critical**: SSN, Credit Cards, Bank Details
- **High**: Email, Phone, Home Address
- **Medium**: Location, Personal Info, Health Data
- **Low**: General Personal Details

## 🎨 Design System

### Color Palette
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #10b981 (Emerald)
- **Success**: #10b981
- **Warning**: #f59e0b
- **Error**: #ef4444
- **Gray Scale**: #111827 to #f9fafb

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700
- **Responsive Scaling**: Fluid typography system

### Components
- **Buttons**: Multiple variants with hover states
- **Cards**: Consistent shadow and border radius
- **Forms**: Accessible input styling
- **Navigation**: Responsive navigation system

## 🔐 Security Features

### Authentication
- **Firebase Auth**: Secure user authentication
- **Email/Password**: Traditional authentication
- **OAuth Support**: Google and GitHub login
- **Session Management**: Secure session handling

### Data Protection
- **Client-side Analysis**: No sensitive data sent to servers
- **Local Storage**: Encrypted local data storage
- **Firestore Rules**: Strict database access controls
- **Input Validation**: Comprehensive input sanitization

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

### Features
- **Mobile-first**: Progressive enhancement approach
- **Touch-friendly**: Optimized for touch interfaces
- **Flexible Layouts**: CSS Grid and Flexbox
- **Scalable Typography**: Responsive font sizing

## 🧪 Testing

### Manual Testing Checklist
- [ ] All pages load correctly
- [ ] Authentication flow works
- [ ] Privacy analysis functions
- [ ] Charts render properly
- [ ] Responsive design works
- [ ] Dark mode toggles
- [ ] PDF export functions

### Browser Compatibility
- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 🚀 Deployment

### Firebase Hosting
```bash
# Build and deploy
firebase deploy

# Deploy specific targets
firebase deploy --only hosting
firebase deploy --only firestore:rules
```

### Environment Variables
Set up environment-specific configurations:
- Development: Local Firebase emulators
- Staging: Test Firebase project
- Production: Production Firebase project

## 📈 Performance Optimization

### Implemented Optimizations
- **Lazy Loading**: Images and non-critical resources
- **Code Splitting**: Modular JavaScript architecture
- **Caching**: Aggressive caching strategies
- **Minification**: CSS and JavaScript minification
- **CDN**: External libraries from CDN

### Performance Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🤝 Contributing

### Development Guidelines
1. Follow the existing code style
2. Write meaningful commit messages
3. Test thoroughly before submitting
4. Update documentation as needed

### Code Style
- **JavaScript**: ES6+ features, consistent naming
- **CSS**: BEM methodology, mobile-first
- **HTML**: Semantic markup, accessibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Chart.js**: Data visualization library
- **Firebase**: Backend services and hosting
- **Font Awesome**: Icon library
- **Google Fonts**: Typography
- **Privacy Community**: Inspiration and best practices

## 📞 Support

For support and questions:
- **Documentation**: Check this README and code comments
- **Issues**: Create GitHub issues for bugs
- **Contact**: Use the contact form in the application

---

**Built with ❤️ for digital privacy protection**
