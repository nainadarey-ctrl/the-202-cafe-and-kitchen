import { ChefHat, Egg, Nut, Star } from 'lucide-react';

export function DietaryMark({ type }) {
  if (type === 'veg') {
    return (
      <span
        className="diet-mark diet-mark--veg"
        role="img"
        aria-label="Vegetarian"
        title="Vegetarian"
      />
    );
  }

  if (type === 'non-veg') {
    return (
      <span
        className="diet-mark diet-mark--non-veg"
        role="img"
        aria-label="Non-Vegetarian"
        title="Non-Vegetarian"
      />
    );
  }

  if (type === 'egg') {
    return (
      <span
        className="badge-icon badge-icon--egg"
        role="img"
        aria-label="Contains Egg"
        title="Contains Egg"
      >
        <Egg size={14} strokeWidth={1.8} fill="#f2cf7e" />
      </span>
    );
  }

  if (type === 'nuts') {
    return (
      <span
        className="badge-icon"
        role="img"
        aria-label="Contains Nuts"
        title="Contains Nuts"
      >
        <Nut size={14} strokeWidth={1.7} />
      </span>
    );
  }

  return null;
}

export function BadgeMark({ type }) {
  if (type === 'bestseller') {
    return (
      <span
        className="badge-icon badge-icon--star"
        role="img"
        aria-label="Bestseller"
        title="Bestseller"
      >
        <Star size={14} strokeWidth={1.6} fill="#e0b24c" />
      </span>
    );
  }

  if (type === 'chef') {
    return (
      <span
        className="badge-icon badge-icon--chef"
        role="img"
        aria-label="Chef's recommendation"
        title="Chef's recommendation"
      >
        <ChefHat size={14} strokeWidth={1.7} />
      </span>
    );
  }

  return null;
}

export function LegendIcon({ legendKey }) {
  if (legendKey === 'veg' || legendKey === 'non-veg' || legendKey === 'egg' || legendKey === 'nuts') {
    return <DietaryMark type={legendKey} />;
  }
  return <BadgeMark type={legendKey} />;
}
