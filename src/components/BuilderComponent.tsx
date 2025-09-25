import { Builder, builder } from '@builder.io/react';
import { useEffect } from 'react';

// Initialize Builder with your API key
// You'll need to get this from your Builder.io account
const BUILDER_API_KEY = process.env.VITE_BUILDER_API_KEY || 'your-builder-api-key';

// Initialize Builder
builder.init(BUILDER_API_KEY);

interface BuilderComponentProps {
  model?: string;
  content?: any;
  [key: string]: any;
}

export const BuilderComponent = ({ model = 'page', content, ...props }: BuilderComponentProps) => {
  useEffect(() => {
    // You can add any initialization logic here
  }, []);

  return (
    <Builder
      model={model}
      content={content}
      {...props}
    />
  );
};

export default BuilderComponent;
