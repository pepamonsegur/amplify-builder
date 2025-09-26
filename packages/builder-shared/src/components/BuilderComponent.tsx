import { Builder } from '@builder.io/react';
import { useEffect } from 'react';
import builder from '../builder.config';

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
