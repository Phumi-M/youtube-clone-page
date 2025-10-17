# YouTube Homepage Clone

A modern, responsive YouTube homepage clone built with HTML, CSS, and JavaScript. This project replicates the core functionality and design of YouTube's homepage with interactive features, dark mode support, and mobile responsiveness.

## Features

### Core Functionality
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Dark Mode Toggle**: Switch between light and dark themes with smooth transitions
- **Interactive Sidebar**: Collapsible sidebar with navigation categories and subscriptions
- **Video Grid**: Dynamic video grid with hover effects and loading animations
- **Search Functionality**: Working search bar with voice search option
- **Category Filters**: Horizontal scrolling category filter buttons
- **Smart Recommendations**: AI-powered recommendation system with multiple tabs

### UI Components
- **Modern Navigation Bar**: Clean navbar with logo, search, and user controls
- **Video Cards**: Thumbnail previews with channel info, views, and timestamps
- **Loading Skeletons**: Smooth loading animations while content loads
- **Modal System**: Video player modal and login/signup modals
- **Ad Integration**: Simulated ad banners and video ads
- **Notification System**: Notification badges and interactive elements

### Interactive Elements
- **Hover Effects**: Smooth hover animations on all interactive elements
- **Click Handlers**: Functional buttons and navigation elements
- **Form Validation**: Login and signup forms with validation
- **Scroll Controls**: Horizontal scrolling for category filters
- **Theme Persistence**: Dark mode preference saved in localStorage

## Project Structure

```
Youtube homepage clone/
├── index.html          # Main HTML file
├── account.html        # Account/Sign-in/Sign-up page
├── styles.css          # Main stylesheet
├── responsive.css      # Responsive design styles
├── account.css         # Account page styles
├── js.script          # JavaScript functionality
└── README.md          # Project documentation
```

## Technologies Used

- **HTML5**: Semantic markup and modern HTML features
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **JavaScript**: Modern JavaScript with error handling
- **Google Material Icons**: Icon library for UI elements
- **Google Fonts**: Roboto font family for typography

## Design Features

### Color Scheme
- **Light Theme**: Clean white background with subtle grays
- **Dark Theme**: Dark background with high contrast text
- **Accent Colors**: YouTube red (#FF0000) for branding
- **Interactive States**: Hover and focus states for all elements

### Typography
- **Primary Font**: Roboto (Google Fonts)
- **Font Weights**: 400 (regular), 500 (medium), 700 (bold)
- **Responsive Text**: Scalable text sizes for different screen sizes

### Layout
- **Grid System**: CSS Grid for video layout
- **Flexbox**: Flexible layouts for navigation and components
- **Mobile-First**: Responsive design starting from mobile
- **Sticky Navigation**: Fixed navbar for easy navigation

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. That's it! The project runs entirely in the browser


## Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## Key Components

### Navigation Bar
- YouTube logo with click handler
- Search bar with voice search
- Theme toggle button
- User account and notification icons

### Sidebar
- Main navigation (Home, Explore, Shorts, Subscriptions)
- Library section (History, Watch Later, Liked Videos)
- Subscriptions with live indicators
- Explore categories
- Settings and help links

### Video Grid
- Responsive grid layout
- Video thumbnails with hover effects
- Channel information and statistics
- Loading skeleton animations

### Account Management
- Dedicated account page (`account.html`)
- Form validation and social login options
- Seamless navigation between pages

## 🔧 Customization

### Adding New Videos
Edit the `mainVideos` array in `js.script` to add your own video data:

```javascript
const mainVideos = [
  {
    title: "Your Video Title",
    channel: "Channel Name",
    views: "1.2M",
    time: "2 days ago",
    thumbnail: "image-url",
    videoId: "unique-id"
  }
];
```

### Styling Modifications
- **Colors**: Modify CSS custom properties in `styles.css`
- **Layout**: Adjust grid and flexbox properties
- **Animations**: Customize transition durations and effects

### Adding Features
- **New Categories**: Add filter buttons and corresponding data
- **Additional Modals**: Extend the modal system
- **API Integration**: Connect to real video APIs

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is for educational purposes. YouTube is a trademark of Google LLC.


## Contact

For questions or feedback about this project, feel free to reach out.

---

**Note**: This is a frontend-only clone for educational purposes. It does not connect to YouTube's actual API or backend services.
