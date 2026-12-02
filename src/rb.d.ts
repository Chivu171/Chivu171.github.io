declare module '*.jsx' {
  // React Bits components ship as plain JSX; typed loosely on purpose.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component: any
  export default Component
}
