# Thai Basil Restaurant Website

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full single-page restaurant website for Thai Basil, Indiranagar, Bengaluru
- Hero section with tagline, background image, and 3 CTA buttons (View Menu, Reserve Table, Order Now)
- About section with storytelling copy about authentic Thai flavours and cozy ambience
- Menu section with 6 categories: Starters, Soups, Main Course, Rice & Noodles, Desserts, Beverages; popular dishes badged as "Customer Favorite"
- Reviews / Testimonials section showing 4.3-star rating from 1,700+ reviews with quote cards
- Gallery section with food photography grid
- Contact section with address (Indiranagar, Bengaluru), phone placeholder, opening hours (12 PM – 11 PM), and embedded Google Maps iframe
- Floating WhatsApp Order button
- Instagram link in footer / contact
- SEO meta tags for "Best Thai restaurant in Bangalore", "Thai food Indiranagar"
- Mobile-responsive layout throughout

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate visual assets: hero banner, food gallery images (Pad Thai, Tom Yum, Mango Sticky Rice, Pineapple Fried Rice, Garlic Prawns, Basil Chicken, restaurant ambience)
2. Generate Motoko backend with data types for menu items, categories, and reviews (table reservation form data stored on-chain)
3. Build React frontend:
   - Sticky navigation with smooth scroll links
   - Hero section with generated banner image
   - About section with warm copy
   - Menu section with category tabs and dish cards with badges
   - Testimonials section with star rating display
   - Gallery grid with food images
   - Contact section with Google Maps iframe
   - Floating WhatsApp button
   - Footer with Instagram link and social icons
   - SEO meta tags injected into document head
   - Warm Thai palette (gold, crimson red, dark wood tones) using OKLCH tokens
   - Elegant scroll-triggered animations via Tailwind and CSS transitions
