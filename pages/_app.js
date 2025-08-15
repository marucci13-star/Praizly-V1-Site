import '../styles/globals.css';

/**
 * Custom App component to initialise pages.  
 *  
 * This file simply imports Tailwind's global styles and renders the page
 * component. Because we aren’t adding any providers (e.g. for data or
 * analytics) at this stage, the implementation is straightforward.  
 */
export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}