import React, { useEffect, useRef } from 'react';

// Import floor plan images
import groundFloorPng from '@/assets/ground-floor.png'; // PNG for ground floor
import firstFloorPng from '@/assets/first-floor.png'; // PNG for first floor
import secondFloorPng from '@/assets/second-floor.png'; // PNG for second floor

type Bounds = { left: number; top: number; width: number; height: number };

interface WithBoundsProps {
  onBoundsChange?: (bounds: Bounds) => void;
}

// Helper component to render an image and report its displayed bounds
const BoundedImage: React.FC<{ src: string; alt: string } & WithBoundsProps> = ({ src, alt, onBoundsChange }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const computeBounds = () => {
    if (!containerRef.current || !imgRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const imgRect = imgRef.current.getBoundingClientRect();
    onBoundsChange?.({
      left: imgRect.left - containerRect.left,
      top: imgRect.top - containerRect.top,
      width: imgRect.width,
      height: imgRect.height,
    });
  };

  useEffect(() => {
    computeBounds();
    const handleResize = () => computeBounds();
    const ResizeObs: any = (window as any).ResizeObserver;
    const ro = ResizeObs ? new ResizeObs(() => computeBounds()) : null;
    if (containerRef.current && ro) ro.observe(containerRef.current);
    window.addEventListener('resize', handleResize);
    const imgEl = imgRef.current;
    imgEl?.addEventListener('load', computeBounds);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (ro && typeof ro.disconnect === 'function') ro.disconnect();
      imgEl?.removeEventListener('load', computeBounds);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-900 relative overflow-hidden">
      <img ref={imgRef} src={src} alt={alt} className="w-full h-full object-contain" />
    </div>
  );
};

// Floor Plan Component for Ground Floor
export const GroundFloorPlan: React.FC<WithBoundsProps> = ({ onBoundsChange }) => (
  <BoundedImage src={groundFloorPng} alt="Ground Floor Plan" onBoundsChange={onBoundsChange} />
);

// Floor Plan Component for First Floor
export const FirstFloorPlan: React.FC<WithBoundsProps> = ({ onBoundsChange }) => (
  <BoundedImage src={firstFloorPng} alt="First Floor Plan" onBoundsChange={onBoundsChange} />
);

// Floor Plan Component for Second Floor
export const SecondFloorPlan: React.FC<WithBoundsProps> = ({ onBoundsChange }) => (
  <BoundedImage src={secondFloorPng} alt="Second Floor Plan" onBoundsChange={onBoundsChange} />
);

// Main Floor Plan Selector Component
interface FloorPlanProps extends WithBoundsProps {
  floorId: string;
}

export const FloorPlan: React.FC<FloorPlanProps> = ({ floorId, onBoundsChange }) => {
  switch (floorId) {
    case 'floor-1':
      return <GroundFloorPlan onBoundsChange={onBoundsChange} />;
    case 'floor-2':
      return <FirstFloorPlan onBoundsChange={onBoundsChange} />;
    case 'floor-3':
      return <SecondFloorPlan onBoundsChange={onBoundsChange} />;
    default:
      return <GroundFloorPlan onBoundsChange={onBoundsChange} />;
  }
};

export default FloorPlan;
