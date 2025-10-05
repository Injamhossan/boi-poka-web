import React from 'react';
import { createBrowserRouter } from "react-router";
import Roots from '../Root/Roots';
import Homes from '../pages/Home/Homes';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
        {
            index: true,
            path: "/",
            Component: Homes,
        }
    ]
        
  }
]);
