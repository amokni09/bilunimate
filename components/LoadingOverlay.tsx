/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import Loader from './BananaLoader';

const LoadingOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 animate-fade-in">
      <Loader className="w-72 h-72" />
    </div>
  );
};

export default LoadingOverlay;