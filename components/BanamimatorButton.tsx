/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { SparklesIcon } from './icons';

interface BiluanimatorButtonProps {
  onClick: () => void;
  'aria-label': string;
  disabled?: boolean;
}

const BiluanimatorButton: React.FC<BiluanimatorButtonProps> = ({ onClick, 'aria-label': ariaLabel, disabled = false }) => {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`group relative w-36 h-36 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:ring-indigo-500
        ${disabled
          ? 'bg-gray-700 filter grayscale cursor-not-allowed'
          : 'bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 transform hover:shadow-2xl hover:shadow-indigo-500/50'
        }`}
      aria-label={ariaLabel}
      aria-disabled={disabled}
    >
      <SparklesIcon className="w-20 h-20 text-yellow-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:rotate-6" />
      <span className="sr-only">Biluanimate Action Button</span>
    </button>
  );
};

export default BiluanimatorButton;