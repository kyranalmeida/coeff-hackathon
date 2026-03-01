# 🛒 CoEff: Smart Shopping in the Loop

With the rising cost of groceries, finding the best prices can feel like a full-time job. Shoppers in urban areas like the Loop have access to multiple supermarkets within a short radius, but comparing prices for everyday staples across all of them is tedious. **CoEff** takes the guesswork out of budgeting, creating a smart companion that automatically finds the best deals so users can stock up on their favorite items while staying within their budget.

---

## ✨ What it does
CoEff is a mobile-first smart shopping application that guarantees the best price on groceries. 
* **Price Comparison:** Users can search for specific items and instantly see a side-by-side price comparison across local stores, complete with a "Best Deal" badge for the lowest price.
* **Smart Shopping List:** Instead of a standard cart, CoEff groups selected items by store. Its built-in suggestion engine calculates the subtotal for each store in real-time and alerts the user to the "Best Overall Deal," showing them exactly where to check out to save the most money on their entire trip.
* **End-to-End Flow:** The app features a complete user journey, from OTP login and category preferences to location-based store suggestions and order history tracking.

## 🛠️ How we built it
Because we wanted to nail the user experience and the core price-comparison concept within the hackathon time limit, we focused entirely on building a robust, interactive frontend prototype using **React.js**.
* **State as a "Pseudo-Backend":** We built complex mock data arrays and used React Hooks (`useState`, `useEffect`) to simulate database interactions. When you add items to the cart or search for a product, the app processes those actions dynamically in the client state.
* **Routing & Architecture:** We used `react-router-dom` to map out the entire user journey, creating a seamless, single-page application that feels exactly like a native mobile app.
* **UI/UX Design:** We designed the interface using pure CSS, focusing on a clean, modern aesthetic, intuitive touch targets, and conditional rendering to make the prototype feel alive.

## 💻 Technologies Used
* **Languages:** JavaScript (ES6+), JSX (HTML5), CSS3
* **Frameworks/Libraries:** React.js, React Router DOM
* **State Management:** React Hooks (`useState`, `useEffect`)
* **Design:** Custom CSS Variables, Flexbox/Grid, strictly simulated 375x812 mobile container

## 🏆 Accomplishments that we're proud of
* **The "Best Overall Deal" Engine:** Even without a backend server, we built a dynamic algorithm purely in React state that evaluates the user's selected items across multiple stores and instantly calculates the cheapest overall checkout option.
* **A Complete, Native-Feeling Journey:** We mapped out and developed over 15 distinct, interconnected routes. From the splash screen and OTP login to the dynamic price comparison and order history, the prototype feels fully fleshed-out.
* **Complex State Management:** We successfully built a clean, bug-free state architecture to handle complex nested arrays—like toggling specific items inside specific stores within the cart—instantly without needing a real database. 
* **Custom Mobile UI/UX:** We built a beautiful, mobile-first interface entirely from scratch using pure CSS. 

## 🧠 What we learned
* **Advanced React Hooks:** We gained a much deeper understanding of how to manage complex state mutations without mutating the original arrays, especially when dealing with nested object toggles in the cart.
* **UI/UX Consistency:** We learned the importance of establishing a strict CSS variable system early on to keep the design consistent across a massive multi-screen application.

## 🚀 What's next for CoEff
* **Backend Integration:** Connecting the frontend to a robust backend API (Node.js/Python) and a real database (PostgreSQL/MongoDB).
* **Live Web Scraping/APIs:** Integrating with actual grocery store APIs to pull in live pricing, inventory, and distance data rather than relying on mock data.
* **Split-Cart Optimization:** Upgrading our cart algorithm to tell users if it is cheaper to split their shopping trip (e.g., "Buy your produce at Fresh Mart and your pantry staples at Jewel-Osco to save an extra $5").
* **User Authentication:** Implementing real SMS OTP verification and user accounts.

---

## 🏃‍♂️ How to Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/kyranalmeida/coeff-hackathon.git](https://github.com/kyranalmeida/coeff-hackathon.git)
   
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
