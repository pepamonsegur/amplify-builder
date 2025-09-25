import { builder } from '@builder.io/react';

// Initialize Builder first
const BUILDER_API_KEY = import.meta.env.VITE_BUILDER_API_KEY || 'your-builder-api-key';
builder.init(BUILDER_API_KEY);

// This file shows how to register your existing components with Builder.io
// Uncomment and modify these examples based on your actual components

// Example: Register a Hero component

import { Hero } from './components/Hero';

builder.registerComponent(Hero, {
  name: 'Hero',
  friendlyName: 'Hero Section',
  description: 'Main hero section with title, subtitle, and background',
  inputs: [
    {
      name: 'title',
      type: 'string',
      defaultValue: 'Welcome to our Festival!',
      required: true
    },
    {
      name: 'subtitle',
      type: 'string',
      defaultValue: 'Join us for an amazing experience'
    },
    {
      name: 'backgroundImage',
      type: 'file',
      allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg', 'webp'],
      helperText: 'Upload a background image for the hero section'
    },
    {
      name: 'ctaText',
      type: 'string',
      defaultValue: 'Get Tickets'
    },
    {
      name: 'ctaLink',
      type: 'string',
      defaultValue: '#tickets'
    }
  ]
});


// Example: Register a Countdown component

import { Countdown } from './components/Countdown';

builder.registerComponent(Countdown, {
  name: 'Countdown',
  friendlyName: 'Event Countdown',
  description: 'Countdown timer to event date',
  inputs: [
    {
      name: 'targetDate',
      type: 'string',
      defaultValue: '2024-12-31T23:59:59',
      helperText: 'Event date in ISO format (YYYY-MM-DDTHH:mm:ss)'
    },
    {
      name: 'title',
      type: 'string',
      defaultValue: 'Time until event'
    },
    {
      name: 'showDays',
      type: 'boolean',
      defaultValue: true
    },
    {
      name: 'showHours',
      type: 'boolean',
      defaultValue: true
    },
    {
      name: 'showMinutes',
      type: 'boolean',
      defaultValue: true
    },
    {
      name: 'showSeconds',
      type: 'boolean',
      defaultValue: true
    }
  ]
});


// Example: Register a Footer component

import { Footer } from './components/Footer';

builder.registerComponent(Footer, {
  name: 'Footer',
  friendlyName: 'Page Footer',
  description: 'Footer with social links and legal information',
  inputs: [
    {
      name: 'socialLinks',
      type: 'list',
      subFields: [
        {
          name: 'platform',
          type: 'string',
          enum: ['facebook', 'twitter', 'instagram', 'youtube', 'tiktok'],
          required: true
        },
        {
          name: 'url',
          type: 'string',
          required: true
        },
        {
          name: 'label',
          type: 'string'
        }
      ]
    },
    {
      name: 'legalLinks',
      type: 'list',
      subFields: [
        {
          name: 'text',
          type: 'string',
          required: true
        },
        {
          name: 'url',
          type: 'string',
          required: true
        }
      ]
    },
    {
      name: 'copyrightText',
      type: 'string',
      defaultValue: '© 2024 Festival Name. All rights reserved.'
    }
  ]
});


// Example: Register a Ticket component

import { TicketCarousel } from './components/TicketCarousel';

builder.registerComponent(TicketCarousel, {
  name: 'TicketCarousel',
  friendlyName: 'Ticket Options',
  description: 'Carousel of ticket options',
  inputs: [
    {
      name: 'tickets',
      type: 'list',
      subFields: [
        {
          name: 'name',
          type: 'string',
          required: true
        },
        {
          name: 'price',
          type: 'string',
          required: true
        },
        {
          name: 'description',
          type: 'richText'
        },
        {
          name: 'features',
          type: 'list',
          subFields: [
            {
              name: 'feature',
              type: 'string'
            }
          ]
        },
        {
          name: 'ctaText',
          type: 'string',
          defaultValue: 'Buy Now'
        },
        {
          name: 'ctaLink',
          type: 'string'
        }
      ]
    }
  ]
});

export default builder;
