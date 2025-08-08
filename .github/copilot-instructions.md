# RxManagerPro - GitHub Copilot Instructions

## Project Overview
RxManagerPro is a React Native pharmacy management app with a bottom tab navigation structure containing Dashboard, Sales, Inventory, and Menu sections. The Menu section uses nested stack navigation for sub-features like Stock Adjustments and What's New.

## Architecture Patterns

### Navigation Structure
- **Main Navigation**: Bottom tab navigator in `App.tsx` with 4 primary screens
- **Nested Navigation**: `MenuNavigator.jsx` handles stack navigation for Menu sub-screens
- **Screen Organization**: Each major feature has its own directory under `screens/`
- **Navigation Props**: All screens receive `navigation` prop for programmatic navigation

### UI Design System

#### Color Palette (Consistent Across App)
- Primary Background: `#EBF5FF` (light blue background for main screens)
- Card/Container Background: `#FFFFFF` (white for content cards)
- Primary Brand Color: `#3899FA` (blue for headers and accents)
- Badge Colors: `#FFCDD2` (red badges), `#90CAF9` (blue badges)
- Text Colors: `#333` (primary text), alternating row backgrounds `#FAFAFA`/`#FFFFFF`

#### Typography System
- **Font Family**: Poppins font family is the standard (requires font assets)
- **Font Weights**: Regular, Medium, SemiBold, Bold, ExtraBold available
- **Usage Pattern**: Headers use `Poppins-SemiBold`, body text uses `Poppins-Regular`

### Component Patterns

#### Table/List Components
- Use alternating row backgrounds for readability (`evenRow`/`oddRow` styles)
- Consistent header styling with `#F5F5F5` background
- Badge system for status indicators (see `StockAdjustments.jsx` for reference)
- Checkbox columns with consistent 40px width and centered alignment

#### Reusable Components
- `WNCard.jsx`: Expandable card component with animation (324px collapsed, 540px expanded)
- Uses `Animated.Value` for smooth height transitions (500ms duration)
- Handles both array and string body content for backward compatibility

## Development Workflow

### Environment Setup
```bash
# Install dependencies
npm install

# iOS setup (first time or after native deps update)
bundle install
bundle exec pod install

# Start Metro bundler
npm start

# Run on platforms
npm run android  # Android
npm run ios      # iOS
```

### Asset Management
- **Fonts**: Located in `assets/fonts/`, registered via `react-native.config.js`
- **Font Linking**: Uses `react-native link` for custom fonts (Poppins family)
- **Vector Icons**: Configured in assets array for proper linking

### Key Dependencies
- **Navigation**: `@react-navigation/native` with bottom tabs and native stack
- **Animations**: Uses `react-native-reanimated` and built-in `Animated` API
- **UI Components**: Heavy use of `SafeAreaView`, `ScrollView` for responsive layouts

## File Organization Conventions

### Screen Structure
```
screens/
  FeatureName/
    FeatureName.jsx     # Main screen component
    SubFeature.jsx      # Sub-screens if needed
```

### Component Naming
- Screen components: PascalCase matching file name (e.g., `AdjustmentTable` in `StockAdjustments.jsx`)
- Use descriptive names that reflect functionality
- Export as default from each file

### Styling Patterns
- Each screen has its own `StyleSheet.create()` object
- Consistent naming: `safeArea`, `header`, `headerTitle`, `container`
- Table styles: `row`, `headerRow`, `evenRow`, `oddRow`, `cellText`, `headerText`
- Badge styles: `badgeRed`, `badgeBlue`, `badgeText` with consistent padding/margins

## Data Flow Patterns
- Static data arrays defined at component level (see `adjustments` array in `StockAdjustments.jsx`)
- Props passed down for dynamic content (see `WNCard` component props)
- No state management library currently - uses local React state

## Testing & Debugging
- Jest configuration present (`jest.config.js`)
- Test files in `__tests__/` directory
- Metro bundler supports Fast Refresh for development
- Use React Native debugger for component inspection

## AI Agent Guidelines
- **Command Execution**: Run terminal commands directly without asking for permission first
- **File Operations**: Create, edit, and modify files as needed to complete tasks
- **Development Flow**: Assume the developer wants immediate action rather than explanatory steps
