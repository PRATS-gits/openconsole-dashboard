import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Cloud } from "lucide-react";

const providers = [
  { id: 'aws', name: 'AWS', color: 'bg-orange-500', textColor: 'text-orange-700', bgLight: 'bg-orange-50' },
  { id: 'gcp', name: 'Google Cloud', color: 'bg-blue-500', textColor: 'text-blue-700', bgLight: 'bg-blue-50' },
  { id: 'azure', name: 'Azure', color: 'bg-cyan-500', textColor: 'text-cyan-700', bgLight: 'bg-cyan-50' }
];

export default function ProviderSwitcher({ activeProvider, onProviderChange, resourceCounts }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-8">
      <div className="flex items-center gap-2">
        <Cloud className="w-5 h-5 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">Cloud Provider:</span>
      </div>
      <div className="flex gap-2 flex-wrap">
        {providers.map(provider => (
          <Button
            key={provider.id}
            variant={activeProvider === provider.id ? "default" : "outline"}
            onClick={() => onProviderChange(provider.id)}
            className={`relative ${
              activeProvider === provider.id 
                ? `${provider.color} hover:opacity-90` 
                : `hover:${provider.bgLight} hover:${provider.textColor} border-gray-200`
            }`}
          >
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${provider.color}`} />
              <span>{provider.name}</span>
              <Badge variant="secondary" className="ml-1 text-xs">
                {resourceCounts[provider.id] || 0}
              </Badge>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}