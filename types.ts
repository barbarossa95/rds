import React from 'react';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ImageGenOptions {
  prompt: string;
  size: '1K' | '2K' | '4K';
}

export type ImageSize = '1K' | '2K' | '4K';

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
  bestFor: string;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}