import { builder } from '@builder.io/react';

// Register your custom components with Builder.io
// This allows them to be used in the visual editor

// Example: Register a Hero component
// builder.registerComponent(Hero, {
//   name: 'Hero',
//   inputs: [
//     {
//       name: 'title',
//       type: 'string',
//       defaultValue: 'Welcome to our festival!'
//     },
//     {
//       name: 'subtitle',
//       type: 'string',
//       defaultValue: 'Join us for an amazing experience'
//     },
//     {
//       name: 'backgroundImage',
//       type: 'file',
//       allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg', 'webp']
//     }
//   ]
// });

// Example: Register a Countdown component
// builder.registerComponent(Countdown, {
//   name: 'Countdown',
//   inputs: [
//     {
//       name: 'targetDate',
//       type: 'string',
//       defaultValue: '2024-12-31T23:59:59'
//     },
//     {
//       name: 'title',
//       type: 'string',
//       defaultValue: 'Time until event'
//     }
//   ]
// });

// Example: Register a Footer component
// builder.registerComponent(Footer, {
//   name: 'Footer',
//   inputs: [
//     {
//       name: 'socialLinks',
//       type: 'list',
//       subFields: [
//         {
//           name: 'platform',
//           type: 'string'
//         },
//         {
//           name: 'url',
//           type: 'string'
//         }
//       ]
//     }
//   ]
// });

// Initialize Builder with your API key
const BUILDER_API_KEY = import.meta.env.VITE_BUILDER_API_KEY || 'your-builder-api-key';
builder.init(BUILDER_API_KEY);

export default builder;
