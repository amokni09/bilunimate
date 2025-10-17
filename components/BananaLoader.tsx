/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { LoaderIcon } from './icons';

const Loader: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <LoaderIcon className="w-1/2 h-1/2 animate-spin text-indigo-400" />
    </div>
  );
};

export default Loader;