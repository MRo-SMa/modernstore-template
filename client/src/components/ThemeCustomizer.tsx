import React, { useState } from 'react';
import { X, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/hooks/use-toast';

interface ThemeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ThemeCustomizer({ isOpen, onClose }: ThemeCustomizerProps) {
  const { theme, font, layout, setTheme, setFont, setLayout } = useTheme();
  const { toast } = useToast();

  const handleThemeChange = (newTheme: 'default' | 'purple' | 'emerald') => {
    setTheme(newTheme);
    toast({
      title: "Theme Updated",
      description: "Theme updated successfully!",
    });
  };

  const handleFontChange = (newFont: string) => {
    setFont(newFont as 'inter' | 'serif' | 'mono');
    toast({
      title: "Font Updated",
      description: "Font updated successfully!",
    });
  };

  const handleLayoutChange = (newLayout: string) => {
    setLayout(newLayout as 'compact' | 'spacious');
    toast({
      title: "Layout Updated",
      description: `Layout changed to ${newLayout}!`,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <Card className="w-80 bg-white shadow-xl relative z-10" data-testid="theme-customizer">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2" data-testid="text-customizer-title">
              <Palette className="h-5 w-5" />
              Customize Theme
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-customizer"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-3 block" data-testid="label-color-scheme">
              Color Scheme
            </Label>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={theme === 'default' ? 'default' : 'outline'}
                className="h-8 bg-blue-600 hover:bg-blue-700 border-blue-600"
                onClick={() => handleThemeChange('default')}
                data-testid="button-theme-default"
              />
              <Button
                variant={theme === 'purple' ? 'default' : 'outline'}
                className="h-8 bg-purple-600 hover:bg-purple-700 border-purple-600"
                onClick={() => handleThemeChange('purple')}
                data-testid="button-theme-purple"
              />
              <Button
                variant={theme === 'emerald' ? 'default' : 'outline'}
                className="h-8 bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
                onClick={() => handleThemeChange('emerald')}
                data-testid="button-theme-emerald"
              />
            </div>
          </div>
          
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2 block" data-testid="label-font-style">
              Font Style
            </Label>
            <Select value={font} onValueChange={handleFontChange}>
              <SelectTrigger data-testid="select-font">
                <SelectValue placeholder="Select font" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inter" data-testid="option-font-inter">Inter (Default)</SelectItem>
                <SelectItem value="serif" data-testid="option-font-serif">Serif</SelectItem>
                <SelectItem value="mono" data-testid="option-font-mono">Monospace</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-3 block" data-testid="label-layout-style">
              Layout Style
            </Label>
            <RadioGroup value={layout} onValueChange={handleLayoutChange}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="compact" id="compact" data-testid="radio-layout-compact" />
                <Label htmlFor="compact" className="text-sm">Compact</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="spacious" id="spacious" data-testid="radio-layout-spacious" />
                <Label htmlFor="spacious" className="text-sm">Spacious</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
