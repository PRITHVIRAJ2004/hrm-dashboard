import React from 'react';

export default function Skeleton({ height = 16, width = '100%', style = {}, className = '' }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ height, width, ...style }}
    />
  );
}
