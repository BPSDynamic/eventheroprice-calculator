# EventHero Pricing Calculator

A modern React-based pricing calculator that helps event organizers calculate exact ticket prices to guarantee ZAR 15 profit per transaction. Built with Next.js, TypeScript, and Tailwind CSS for easy deployment on AWS Amplify.

## Features

- 🎯 **Guaranteed Profit**: Every calculated price ensures minimum ZAR 15.00 profit
- 🧠 **Psychological Pricing**: Uses familiar South African price points for better conversion
- 💰 **Fee Calculation**: Automatically calculates payment processing fees (2.9% + ZAR 1 + 15% VAT)
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Real-time Calculation**: Instant results as you type
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: AWS Amplify (optimized)

## Local Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd eventhero-pricing
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
# or
yarn build
```

## Deployment to AWS Amplify

### Option 1: Connect GitHub Repository (Recommended)

1. **Push to GitHub**: Commit and push your code to a GitHub repository

2. **Connect to Amplify**:
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Choose "GitHub" and authorize access
   - Select your repository and branch

3. **Configure Build Settings**:
   - Amplify will auto-detect Next.js and use these settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

4. **Deploy**: Click "Save and deploy"

### Option 2: Manual Deployment

1. **Build locally**:
```bash
npm run build
```

2. **Upload to Amplify**:
   - Create a new Amplify app
   - Choose "Deploy without Git provider"
   - Upload your built files

### Environment Variables (if needed)

If you need to add environment variables later:
- Go to your Amplify app → Environment variables
- Add any required variables (e.g., API keys)

## Project Structure

```
eventhero-pricing/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main page component
├── components/             # React components
│   └── PricingCalculator.tsx  # Main calculator component
├── types/                  # TypeScript type definitions
│   └── pricing.ts         # Pricing-related types
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── next.config.js          # Next.js configuration
└── README.md               # This file
```

## Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `app/globals.css` for custom CSS classes
- Use Tailwind utility classes in components

### Business Logic
- Update fee calculations in `components/PricingCalculator.tsx`
- Modify preferred price points for different regions
- Adjust profit margins as needed

### Features
- Add new pricing strategies
- Implement data persistence
- Add export functionality
- Integrate with external APIs

## Performance Optimization

The app is already optimized for production:
- ✅ Next.js automatic code splitting
- ✅ Tailwind CSS purging of unused styles
- ✅ TypeScript for better performance
- ✅ Responsive images and lazy loading ready

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions:
- Create an issue in the GitHub repository
- Contact the development team

---

**Built with ❤️ for EventHero**
