'use client'

import { builder } from '@builder.io/react';
import { registerSharedComponents } from '@amplify-builder/shared';

if (typeof window !== 'undefined') {
  const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY;
  if (apiKey) {
    builder.init(apiKey);
    registerSharedComponents();
  }
}
