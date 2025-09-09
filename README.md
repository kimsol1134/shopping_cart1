# Shopping Cart Application

A modern shopping cart application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✅ **Product Management**: View products with images, names, and prices
- ✅ **Cart Functionality**: Add, remove, and update quantities
- ✅ **Selection System**: Individual and bulk selection with "Select All" functionality
- ✅ **Real-time Calculations**: Automatic price calculation with shipping fees
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Persistent Storage**: Cart data persists using localStorage
- ✅ **Interactive UI**: Confirmation modals for delete actions
- ✅ **Korean Localization**: UI text in Korean

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app router files
│   ├── page.tsx           # Main shopping cart page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global CSS with Tailwind
├── components/
│   ├── cart/              # Cart-specific components
│   │   ├── CartItem.tsx   # Individual cart item component
│   │   ├── CartList.tsx   # Cart items list with bulk actions
│   │   └── CartSummary.tsx # Order summary and checkout
│   └── ui/                # Reusable UI components
│       ├── Button.tsx     # Button component
│       └── Checkbox.tsx   # Checkbox component
├── hooks/
│   └── useCart.ts         # Custom hook for cart logic
├── lib/
│   └── utils.ts           # Utility functions
├── types/
│   └── index.ts           # TypeScript type definitions
├── constants/
│   └── index.ts           # Constants and dummy data
└── public/
    └── images/            # Product images
```

## Key Features

### Cart Management
- **Select/Deselect Items**: Individual checkboxes and "Select All" functionality
- **Quantity Controls**: Increase/decrease quantity with + and - buttons  
- **Delete Confirmation**: Modal confirmations before removing items
- **Bulk Operations**: Select multiple items and delete them together

### Price Calculations
- **Subtotal**: Sum of selected items (price × quantity)
- **Shipping**: ₩3,000 for orders under ₩50,000, free for ₩50,000+
- **Total**: Subtotal + shipping fee
- **Real-time Updates**: All calculations update instantly

### Data Persistence
- **localStorage Integration**: Cart data automatically saved
- **Dummy Data**: Pre-loaded with sample products on first visit
- **State Sync**: Changes immediately reflected in storage

### Responsive Design
- **Desktop**: Two-column layout (cart list + summary sidebar)
- **Mobile**: Single column with summary below cart items
- **Sticky Summary**: Order summary stays visible while scrolling

## Usage Examples

### Basic Operations
1. **Select items**: Check individual products or use "Select All"
2. **Adjust quantities**: Use +/- buttons to change quantities
3. **Remove items**: Click delete button (with confirmation)
4. **Checkout**: Click the checkout button (placeholder functionality)

### Business Logic
- **Minimum quantity**: Cannot go below 1 item
- **Delete on zero**: Attempting to decrease quantity from 1 shows delete confirmation
- **Free shipping**: Automatic when order total reaches ₩50,000
- **Dynamic totals**: All prices update in real-time

## Technical Details

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for responsive design
- **State Management**: React hooks (useState, useEffect, useMemo, useCallback)
- **Storage**: Browser localStorage for persistence
- **Images**: Next.js Image component for optimization

## Build and Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```