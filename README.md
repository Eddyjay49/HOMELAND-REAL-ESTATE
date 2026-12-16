# HOMELAND – Real Estate Web Application

HOMELAND is a modern and responsive real estate web application designed to make property discovery and selection easier. Users can explore available properties, view detailed property information, add properties to their cart, and submit property orders for further assistance.

The application is built with React and Tailwind CSS, with a focus on a clean user interface, responsive design, and a smooth user experience.

## Features

- **Responsive Navigation:** Easy navigation across the application's pages on desktop and mobile devices.
- **Homepage:** Introduces the platform and showcases featured properties and property categories.
- **Property Listings:** Browse available properties and explore their details.
- **Property Details:** View individual property information, including images, prices, locations, and property features.
- **Shopping Cart:** Add and remove selected properties and view the total price.
- **Dynamic Cart Count:** The navigation bar displays the current number of selected properties.
- **Checkout:** Review selected properties and submit an order with personal contact information.
- **Contact Page:** Send enquiries through the contact form.
- **Responsive Design:** Optimised for different screen sizes, including mobile phones, tablets, and desktop computers.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- Vite
- EmailJS
- Git and GitHub
- Vercel

## Project Structure

The project follows a component-based React structure, with reusable components, separate pages, context management, and property data.

```text
realestate/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── routes/
│   ├── validation/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .gitignore
├── .eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── .vite.config.js
└── README.md
```

## Getting Started

Follow these instructions to run the project on your local computer.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project directory:

```bash
cd realestate
```

3. Install the project dependencies:

```bash
npm install
```

4. Configure the environment variables as explained below.

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in your terminal to view the application.

## Environment Variables

The contact form uses EmailJS to handle message submissions.

To configure EmailJS, create a `.env` file in the root directory of the project and add the required environment variables.

Example:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

**Important:**

- Replace the example values with your own EmailJS configuration.
- The variable names must match those referenced in the application code.
- Never upload your actual `.env` file to GitHub.
- Environment variables used by Vite with the `VITE_` prefix are exposed to the browser. Do not store private secrets in them.

## Available Scripts

Run these commands from the project directory:

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Starts the development server.         |
| `npm run build`   | Builds the application for production. |
| `npm run preview` | Previews the production build locally. |

## Cart and Checkout

HOMELAND uses React Context API to manage selected properties across different components.

Users can add properties to their cart, remove selected properties, review the total price, and submit a property order.

The current checkout process provides a frontend order confirmation. Backend order storage and online payment integration are not yet implemented.

## Deployment

The application is intended to be deployed using Vercel.

The GitHub repository can be connected to Vercel for deployment and automatic updates whenever changes are pushed to the main branch.

## Future Improvements

Planned improvements include:

- Functional property search and filtering.
- More advanced property categorisation.
- Backend integration for property and order management.
- Persistent cart and order data.
- User authentication.
- Online payment integration.

## Author

**Nwaba Jeremiah Eze**

Frontend Developer

## License

This project is currently intended for learning and portfolio purposes. A formal open-source licence has not yet been specified.
