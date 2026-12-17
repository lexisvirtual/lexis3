import React from 'react';
import { Link } from 'react-router-dom';

const TopicCard = ({ to, title, description }) => (
  <Link
    to={to}
    className="block bg-[var(--mist)] rounded-2xl p-6 hover:bg-white hover:shadow-md transition-all group"
  >
    <span className="block text-[var(--ink)] font-bold mb-2 group-hover:text-[var(--goldk)] transition-colors">
      {title}
    </span>
    {description && (
      <p className="text-sm text-[var(--soft)] leading-relaxed line-clamp-3">{description}</p>
    )}
  </Link>
);

export default TopicCard;
