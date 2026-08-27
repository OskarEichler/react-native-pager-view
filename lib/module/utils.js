"use strict";

import React, { Children } from 'react';
import { StyleSheet, View } from 'react-native';
import { jsx as _jsx } from "react/jsx-runtime";
export const childrenWithOverriddenStyle = (children, _pageMargin = 0, _orientation = 'horizontal') => {
  return Children.map(children, child => {
    if (child == null) {
      return null;
    }
    const element = child;
    return /*#__PURE__*/_jsx(View, {
      style: StyleSheet.absoluteFill,
      collapsable: false,
      children: /*#__PURE__*/React.cloneElement(element, {
        ...element.props,
        style: [element.props.style, StyleSheet.absoluteFill]
      })
    });
  });
};
//# sourceMappingURL=utils.js.map