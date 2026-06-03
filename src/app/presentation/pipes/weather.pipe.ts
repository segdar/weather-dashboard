import { Pipe, PipeTransform } from "@angular/core";

interface WeatherVibeData {
  emoji: string;
  icon: string;
  bgGradient: string;
  badgeClass: string;
  colorClass: string;
}

@Pipe({
  name: 'weatherVibe',
  pure: true,
  standalone: true
})
export class WeatherVibePipe implements PipeTransform {
  private vibes: Record<string, WeatherVibeData> = {
    'clear': {
      emoji: '☀️',
      icon: 'wb_sunny',
      bgGradient: 'from-amber-500/5 to-orange-500/5 border-orange-500/25',
      badgeClass: 'bg-orange-500/10 text-orange-200 border-orange-500/30',
      colorClass: 'text-orange-400'
    },
    'clouds': {
      emoji: '☁️',
      icon: 'cloud',
      bgGradient: 'from-slate-400/5 to-slate-600/5 border-slate-500/25',
      badgeClass: 'bg-slate-400/10 text-slate-200 border-slate-400/30',
      colorClass: 'text-slate-400'
    },
    'rain': {
      emoji: '🌧️',
      icon: 'umbrella',
      bgGradient: 'from-blue-500/5 to-indigo-600/5 border-blue-500/25',
      badgeClass: 'bg-blue-500/10 text-blue-200 border-blue-500/30',
      colorClass: 'text-blue-400'
    },
    'drizzle': {
      emoji: '🌦️',
      icon: 'opacity',
      bgGradient: 'from-teal-400/5 to-blue-500/5 border-teal-500/25',
      badgeClass: 'bg-teal-500/10 text-teal-200 border-teal-500/30',
      colorClass: 'text-teal-400'
    },
    'snow': {
      emoji: '❄️',
      icon: 'ac_unit',
      bgGradient: 'from-cyan-100/10 to-blue-300/5 border-cyan-400/25',
      badgeClass: 'bg-cyan-500/10 text-cyan-205 border-cyan-500/30',
      colorClass: 'text-cyan-400'
    },
    'thunderstorm': {
      emoji: '🌩️',
      icon: 'thunderstorm',
      bgGradient: 'from-purple-500/5 to-slate-800/10 border-purple-500/25',
      badgeClass: 'bg-purple-500/10 text-purple-200 border-purple-500/30',
      colorClass: 'text-purple-400'
    },
    'mist': {
      emoji: '🌫️',
      icon: 'blur_on',
      bgGradient: 'from-zinc-400/5 to-slate-500/5 border-zinc-400/25',
      badgeClass: 'bg-zinc-500/10 text-zinc-200 border-zinc-500/30',
      colorClass: 'text-zinc-400'
    },
    'smoke': {
      emoji: '🌫️',
      icon: 'smoke_free',
      bgGradient: 'from-zinc-400/5 to-slate-500/5 border-zinc-400/25',
      badgeClass: 'bg-zinc-500/10 text-zinc-200 border-zinc-500/30',
      colorClass: 'text-zinc-400'
    },
    'haze': {
      emoji: '🌫️',
      icon: 'dehaze',
      bgGradient: 'from-amber-400/5 to-zinc-500/5 border-zinc-400/25',
      badgeClass: 'bg-amber-500/10 text-amber-200 border-amber-500/30',
      colorClass: 'text-amber-400'
    },
    'dust': {
      emoji: '🌫️',
      icon: 'filter_vintage',
      bgGradient: 'from-amber-400/5 to-zinc-500/5 border-zinc-400/25',
      badgeClass: 'bg-amber-500/10 text-amber-200 border-amber-500/30',
      colorClass: 'text-amber-400'
    },
    'fog': {
      emoji: '🌫️',
      icon: 'waves',
      bgGradient: 'from-zinc-400/5 to-slate-500/5 border-zinc-400/25',
      badgeClass: 'bg-zinc-500/10 text-zinc-200 border-zinc-500/30',
      colorClass: 'text-zinc-400'
    }
  };

  private defaultVibe: WeatherVibeData = {
    emoji: '🌡️',
    icon: 'cloud_queue',
    bgGradient: 'from-emerald-400/5 to-teal-500/5 border-emerald-500/25',
    badgeClass: 'bg-emerald-500/10 text-emerald-200 border-emerald-500/30',
    colorClass: 'text-emerald-400'
  };

  transform(value: string | undefined | null, type: 'emoji' | 'icon' | 'bg' | 'badge' | 'color' = 'emoji'): string {
    if (!value) {
      if (type === 'bg') return this.defaultVibe.bgGradient;
      if (type === 'badge') return this.defaultVibe.badgeClass;
      if (type === 'color') return this.defaultVibe.colorClass;
      if (type === 'icon') return this.defaultVibe.icon;
      return this.defaultVibe.emoji;
    }

    const key = value.toLowerCase().trim();
    const vibe = this.vibes[key] || this.defaultVibe;

    switch (type) {
      case 'icon':
        return vibe.icon;
      case 'bg':
        return vibe.bgGradient;
      case 'badge':
        return vibe.badgeClass;
      case 'color':
        return vibe.colorClass;
      case 'emoji':
      default:
        return vibe.emoji;
    }
  }
}
