# 🍏 Foodiary

A modern, AI-powered food diary application that makes meal tracking effortless. Simply snap a photo or record audio of your meal, and let AI do the rest.

## About

**Foodiary** is a serverless food tracking application built on AWS that leverages artificial intelligence to automatically analyze your meals and extract detailed nutritional information. Whether you're monitoring your calorie intake, tracking macronutrients, or working towards specific health goals, Foodiary simplifies the process by eliminating manual data entry.

The application processes meal inputs through an intelligent pipeline that identifies food items, estimates quantities, and calculates nutritional values—all from a simple photo or voice recording. Built with scalability and reliability in mind, Foodiary uses a fully serverless architecture that can handle everything from personal use to large-scale deployments.

### Tech Stack

- **Runtime:** Node.js 24.x with TypeScript
- **Framework:** Serverless Framework
- **Cloud Provider:** AWS
  - Lambda for serverless functions
  - DynamoDB for data storage
  - S3 for meal image storage
  - CloudFront CDN for fast content delivery
  - SQS for asynchronous meal processing
  - Cognito for user authentication
- **AI:** Google Generative AI for food recognition and nutritional analysis
- **Architecture:** Clean architecture with separated concerns (entities, use cases, controllers)

## Installation

### Prerequisites

- Node.js 24.x or higher
- pnpm (or npm/yarn)
- AWS CLI configured with appropriate credentials
- Serverless Framework CLI (`npm install -g serverless`)
- AWS account with permissions to create resources
- Google Generative AI API key

### Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/bakajeff/foodiary-api.git
   cd foodiary
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Configure environment variables:**

   Create a `.env` file in the root directory with your credentials and configuration:

   ```bash
   # Add your environment-specific variables
   # See sls/config/env.yml and
   # .env.example for required variables
   ```

4. **Configure Serverless Framework:**

   Update the `org` field in `serverless.yml` with your Serverless Framework organization name.

5. **Type check:**

   ```bash
   pnpm typecheck
   ```

6. **Deploy to AWS:**

   ```bash
   serverless deploy
   ```

   This will create all necessary AWS resources including:
   - API Gateway endpoints
   - Lambda functions
   - DynamoDB tables
   - S3 buckets
   - Cognito user pool
   - CloudFront distribution
   - SQS queues

7. **Note your API endpoint:**

   After deployment, the Serverless Framework will output your API Gateway endpoint URL. Save this for connecting your frontend application.

## Features

### 🤖 AI-Powered Meal Analysis

- **Automatic Food Recognition:** Upload a photo of your meal and let AI identify all food items
- **Voice Input Support:** Describe your meal verbally and have it processed automatically
- **Nutritional Extraction:** Automatically calculates calories, proteins, carbohydrates, and fats for each food item

### 📊 Comprehensive Tracking

- **Meal History:** View all your meals organized by day
- **Detailed Breakdown:** See individual food items with their quantities and nutritional values
- **Real-time Processing:** Asynchronous meal processing with status tracking (uploading, queued, processing, success, failed)

### 🎯 Goal Management

- **Custom Nutritional Goals:** Set personalized daily targets for calories and macronutrients
- **Progress Tracking:** Monitor your progress towards your goals with automatic calculations
- **Profile Management:** Maintain user profiles with dietary preferences and targets

### 🔐 Secure & Scalable

- **JWT Authentication:** Secure API access via AWS Cognito
- **User Isolation:** Each account's data is completely isolated and secure
- **CDN Delivery:** Fast meal image loading via CloudFront
- **Serverless Architecture:** Automatically scales to handle any load without infrastructure management

### 📱 REST API

Well-structured HTTP API with endpoints for:

- Authentication (signup, signin, password management)
- Meal management (create, retrieve, list by day)
- Profile management
- Goal tracking
- Account management

### 🏗️ Developer-Friendly

- **Clean Architecture:** Separated concerns with entities, use cases, controllers, and infrastructure layers
- **Type Safety:** Full TypeScript implementation with Zod schema validation
- **Modern Tooling:** ESBuild for fast builds, ESLint for code quality
- **Individual Packaging:** Each Lambda function is packaged independently for optimal cold start performance

---

Built with TypeScript and AWS Serverless
