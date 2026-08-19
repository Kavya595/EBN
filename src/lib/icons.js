// Central icon registry.
//
// Content in src/data/content.js references icons by name (string), e.g. { icon: 'Gem' }.
// Using `import * as Icons from 'lucide-react'` to resolve those strings pulls the ENTIRE
// icon library into the bundle, because Rollup can't tell which icons are actually used.
// Instead we import only the icons referenced in content.js by name, and expose them
// through this small lookup map — this keeps the bundle tree-shakeable.
import {
  TrendingUp,
  Users,
  HeartPulse,
  GraduationCap,
  ShieldCheck,
  FileCheck2,
  Headset,
  Gem,
  Rocket,
  HeartHandshake,
  Layers,
  Activity,
  Cog,
  Leaf,
  CheckCircle2,
  BadgeCheck,
  Flame,
  Lock,
  Waves,
  Dumbbell,
  Building,
  FerrisWheel,
  Footprints,
  Trees,
  Camera,
  Zap,
  ParkingCircle,
  Sparkles,
} from 'lucide-react';

export const iconMap = {
  TrendingUp,
  Users,
  HeartPulse,
  GraduationCap,
  ShieldCheck,
  FileCheck2,
  Headset,
  Gem,
  Rocket,
  HeartHandshake,
  Layers,
  Activity,
  Cog,
  Leaf,
  CheckCircle2,
  BadgeCheck,
  Flame,
  Lock,
  Waves,
  Dumbbell,
  Building,
  FerrisWheel,
  Footprints,
  Trees,
  Camera,
  Zap,
  ParkingCircle,
  Sparkles,
};

/** Look up an icon component by the string name used in content.js, with a safe fallback. */
export function getIcon(name, fallback = Sparkles) {
  return iconMap[name] || fallback;
}
