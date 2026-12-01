import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import Blog from './Blog';

const data = JSON.parse(document.getElementById('blog-data').textContent);
hydrateRoot(document.getElementById('blog-root'), <Blog data={data} />);
