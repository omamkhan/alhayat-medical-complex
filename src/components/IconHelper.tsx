import React from 'react';
import {
  Stethoscope,
  Scissors,
  Baby,
  HeartHandshake,
  Ambulance,
  ScanLine,
  FlaskConical,
  Pill,
  ShieldCheck,
  BedDouble,
  Activity,
  Flame,
  Radio,
  Beaker,
  Heart,
} from 'lucide-react';

interface IconHelperProps {
  name: string;
  size?: number;
  className?: string;
}

export default function IconHelper({ name, size = 24, className = '' }: IconHelperProps) {
  switch (name) {
    case 'Stethoscope':
      return <Stethoscope size={size} className={className} />;
    case 'Scissors':
      return <Scissors size={size} className={className} />;
    case 'Baby':
      return <Baby size={size} className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake size={size} className={className} />;
    case 'Heart':
      return <Heart size={size} className={className} />;
    case 'Ambulance':
      return <Ambulance size={size} className={className} />;
    case 'ScanLine':
    case 'Radio':
      return <ScanLine size={size} className={className} />;
    case 'FlaskConical':
    case 'Beaker':
      return <FlaskConical size={size} className={className} />;
    case 'Pill':
    case 'Pills':
      return <Pill size={size} className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck size={size} className={className} />;
    case 'BedDouble':
      return <BedDouble size={size} className={className} />;
    case 'Flame':
      return <Flame size={size} className={className} />;
    case 'Activity':
    default:
      return <Activity size={size} className={className} />;
  }
}
