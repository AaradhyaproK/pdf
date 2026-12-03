import React, { ReactNode } from 'react';

/**
 * Wraps the Indian Rupee symbol (₹, U+20B9) in a system sans-serif span so
 * `next/font/google` Inter does not trigger an extra 83.9 KB `latin-ext`
 * `.woff2` font download before First/Largest Contentful Paint.
 */
export function renderWithSystemRupee(node: ReactNode): ReactNode {
  if (typeof node === 'string') {
    if (!node.includes('₹')) return node;
    const parts = node.split('₹');
    return parts.map((part, idx) =>
      idx < parts.length - 1 ? (
        <React.Fragment key={idx}>
          {part}
          <span className="inr-sym">₹</span>
        </React.Fragment>
      ) : (
        part
      )
    );
  }
  if (Array.isArray(node)) {
    return node.map((child, idx) => (
      <React.Fragment key={idx}>{renderWithSystemRupee(child)}</React.Fragment>
    ));
  }
  if (React.isValidElement<{ children?: ReactNode }>(node) && node.props?.children) {
    return React.cloneElement(node, {
      children: renderWithSystemRupee(node.props.children),
    });
  }
  return node;
}
