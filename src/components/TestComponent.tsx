import React from 'react';
import { Button } from '@/components/ui/button';

export default function TestComponent() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Welcome to OpenConsole Dashboard</h1>
      <p className="mb-4 text-gray-600">
        This is a test component using React, Tailwind CSS, and Shadcn UI.
      </p>
      <div className="space-x-2">
        <Button>Default Button</Button>
        <Button variant="secondary">Secondary Button</Button>
        <Button variant="outline">Outline Button</Button>
      </div>
    </div>
  );
}
