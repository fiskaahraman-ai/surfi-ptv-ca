import NextLink from 'next/link';

// next/link without viewport prefetching: the static pages are small and prefetch competes with the hero on slow phones.
export default function Link(props) {
  return <NextLink prefetch={false} {...props} />;
}
