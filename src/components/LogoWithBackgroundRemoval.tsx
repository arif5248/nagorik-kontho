import { useState, useEffect } from "react";
import { removeBackground, loadImage } from "@/utils/backgroundRemoval";

interface LogoWithBackgroundRemovalProps {
  src: string;
  alt: string;
  className?: string;
}

const LogoWithBackgroundRemoval = ({ src, alt, className }: LogoWithBackgroundRemovalProps) => {
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const processImage = async () => {
      try {
        setIsProcessing(true);
        
        // Fetch the image
        const response = await fetch(src);
        const blob = await response.blob();
        
        // Load as image element
        const imageElement = await loadImage(blob);
        
        // Remove background
        const processedBlob = await removeBackground(imageElement);
        
        // Create URL for processed image
        const url = URL.createObjectURL(processedBlob);
        setProcessedImageUrl(url);
        
      } catch (error) {
        console.error('Failed to process image:', error);
        // Fallback to original image
        setProcessedImageUrl(src);
      } finally {
        setIsProcessing(false);
      }
    };

    processImage();

    return () => {
      // Clean up the blob URL
      if (processedImageUrl) {
        URL.revokeObjectURL(processedImageUrl);
      }
    };
  }, [src]);

  if (isProcessing) {
    return (
      <div className={`${className} bg-muted animate-pulse`}>
        {/* Loading placeholder */}
      </div>
    );
  }

  return (
    <img 
      src={processedImageUrl || src} 
      alt={alt} 
      className={className}
    />
  );
};

export default LogoWithBackgroundRemoval;