
# React Native Template

This template provides a professional, scalable, and production-ready foundation for building React Native applications designed for monetization through ads. It comes pre-configured with a suite of best-in-class libraries and follows common patterns used by experienced React Native developers.

## Architecture: Feature-First

This template follows a professional **Feature-First** architecture. This pattern is highly scalable and makes the codebase easy to navigate and maintain.

```
src/
├── components/            # Reusable UI components (design system)
├── core/                  # Shared code across all features
│   ├── services/          # Singleton services (API, etc.)
│   └── store/             # Redux store
├── features/              # Each feature gets its own folder
│   └── home/
│   └── settings/
└── navigation/            # Navigation setup
```

### The `core` Directory

- **`core/services`**: Houses singleton services like `ApiService`. 
- **`core/store`**: Contains the Redux store configuration.

### The `features` Directory

Each folder inside `features` is a self-contained module. All the code related to a single feature (e.g., `home`, `settings`, `profile`) lives here. This makes it easy to work on a feature in isolation.

- **`presentation/screens`**: The main screen(s) for the feature.
- **`presentation/widgets`**: Widgets that are specific to this feature and are not used anywhere else.

This structure provides a clear and scalable path for growing your application.

---

## Core Libraries & Usage

This template is built on a foundation of carefully selected libraries. Here’s what each one does and how to use it.

### `React Navigation` (Navigation)

- **Purpose**: A declarative routing package that simplifies navigation, handles deep linking, and uses the app's URL to manage state. 
- **Why it's here**: It provides a robust, URL-based navigation system that is essential for complex apps. The `BottomTabNavigator` feature is perfect for persistent layouts, like our bottom navigation bar.

### `TanStack Query` (Server State Management)

- **Purpose**: A powerful library for fetching, caching, and updating data from your API. It handles loading, success, and error states for you.
- **Why it's here**: It simplifies data fetching and caching, making your app more performant and resilient.

### `Redux Toolkit` (Global State Management)

- **Purpose**: A predictable and scalable state management library for client-side state (e.g., theme, user settings, session info).
- **Why it's here**: It provides a centralized way to manage your app's global state.

### `Axios` (Networking)

- **Purpose**: A powerful HTTP client for JavaScript, similar to `dio`. It supports interceptors, global configuration, file downloads, and more.
- **Why it's here**: It provides a robust and configurable way to interact with APIs.

### `Styled Components` (Styling)

- **Purpose**: A library for creating reusable component-based design systems.
- **Why it's here**: It allows you to write CSS in your JavaScript, making it easier to create and maintain your app's styles.

### Theming

The template includes a basic theming system with support for light and dark modes. The theme is managed using `styled-components`' `ThemeProvider` and Redux Toolkit.

- **`src/core/theme.ts`**: This file contains the theme definitions for light and dark modes. You can customize the colors, spacing, and typography in this file.
- **`src/core/themeSlice.ts`**: This file contains the Redux slice for managing the theme state.
- **`SettingsScreen`**: The settings screen contains a switch for toggling between light and dark mode.

### `react-native-google-mobile-ads` (Monetization)

- **Purpose**: The official plugin for integrating Google Mobile Ads (AdMob).
- **Why it's here**: This is the primary tool for monetizing the app. The template includes a ready-to-use banner ad implementation.

### `Firebase`

- **Purpose**: Firebase is a powerful backend-as-a-service platform. This template makes its inclusion optional and simple to configure.
# react-native-template
