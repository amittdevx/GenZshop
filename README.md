# GenZshop

GenZshop is a React Native shopping app built with Expo and Expo Router. It includes a mock login flow, product listing, product details, cart management, app settings, and Android APK build configuration with EAS.

## Features

- Mock authentication flow: `Login -> OTP -> Home`
- Indian mobile number validation on login
- Bottom tab navigation with `Home`, `Cart`, and `Settings`
- Product listing from Fake Store API
- Infinite scroll pagination on Home
- Pull to refresh on the product list
- Product details screen with:
  - add to cart
  - cart shortcut in header
  - image preview modal
  - pinch to zoom, drag, and double tap zoom
- Cart screen with:
  - live total price
  - quantity increase/decrease
  - remove item
  - clear cart
  - empty cart state
- Settings screen for controlling UI behavior
- Custom app icon assets for Expo, Android, splash, and favicon

## Tech Stack

- Expo SDK 54
- React Native 0.81
- React 19
- Expo Router
- TypeScript
- React Native Gesture Handler
- React Native Reanimated

## App Flow

1. App opens on the Login screen.
2. User enters a valid Indian mobile number.
3. User goes to OTP screen.
4. After mock OTP verification, user enters the main app.
5. User can browse products, open product details, and manage the cart.

After entering the main app, back navigation should not take the user back to Login or OTP.

## Project Structure

```text
app/
  _layout.tsx              Root stack and global providers
  index.tsx                Login screen
  otp.tsx                  Mock OTP screen
  (tabs)/
    _layout.tsx            Bottom tabs layout
    index.tsx              Home screen
    cart.tsx               Cart screen
    settings.tsx           Settings screen
  product/
    [id].tsx               Product details screen

context/
  AppSettingsContext.tsx   Global app settings state
  CartContext.tsx          Global cart state

types/
  shop.ts                  Product and cart item types

constants/
  countries.ts             Country list data

assets/images/
  icon.png
  favicon.png
  splash-icon.png
  android-icon-foreground.png
  android-icon-background.png
  android-icon-monochrome.png
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go app or Android/iOS emulator

### Install dependencies

```bash
npm install
```

### Start the app

```bash
npm run start
```

### Run on Android

```bash
npm run android
```

### Run on iOS

```bash
npm run ios
```

### Run on web

```bash
npm run web
```

## Login Validation

The login screen currently validates Indian mobile numbers only.

Rules:

- must be exactly 10 digits
- must start with `6`, `7`, `8`, or `9`
- OTP flow is mock only

## Product API

Products are fetched from:

```text
https://fakestoreapi.com/products
```

Single product details are fetched from:

```text
https://fakestoreapi.com/products/:id
```

## Settings Available in App

The Settings screen currently supports:

- show product descriptions
- show product categories
- compact product cards
- add to cart confirmations
- order notifications placeholder toggle

## Cart Behavior

- Adding the same product again increases quantity
- Quantity cannot go below `1`
- To remove an item completely, use the `Remove` button
- Cart badge updates in the tab bar

## Image Viewer Behavior

On the product details screen:

- tap image to open full-screen preview
- pinch to zoom
- drag image after zooming
- double tap to zoom in/out
- close with `X`

## Build APK

This project includes an EAS build profile in [eas.json](/abs/path/c:/Users/amit_/myExpoAppRN/eas.json).

### Release APK command

```bash
npx eas-cli build --platform android --profile production-apk
```

### Important

You must be logged into Expo before running the build:

```bash
npx eas-cli login
```

Or set an Expo token:

```bash
EXPO_TOKEN=your_token_here
```

## Type Check

Run TypeScript check with:

```bash
npx tsc --noEmit
```

## Notes

- This app uses mock OTP verification for demo purposes.
- Product data comes from a public fake API.
- Release APK build uses EAS cloud build because this repo does not currently contain a native `android/` directory.

## Future Improvements

- real authentication and OTP provider
- persistent login session
- persistent cart storage
- search and filters
- order history
- payment integration
- better image gallery experience

