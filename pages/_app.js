import '../styles/globals.css';
import Layout from '../components/Layout';
import { MotionConfig } from 'framer-motion';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
config.autoAddCss = false;
export default function MyApp({ Component, pageProps }) { return <MotionConfig reducedMotion="user"><Layout><Component {...pageProps} /></Layout></MotionConfig>; }
