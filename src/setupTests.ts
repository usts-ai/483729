import "@testing-library/jest-dom";

jest.mock("framer-motion", () => {
  const React = require("react");

  const motionHandler: ProxyHandler<object> = {
    get: (_target, prop: string) =>
      React.forwardRef(
        (
          { children, initial, animate, whileInView, whileHover, whileTap, variants, transition, viewport, ...rest }: Record<string, unknown>,
          ref: React.Ref<HTMLElement>
        ) =>
          React.createElement(prop, { ref, ...rest }, children as React.ReactNode)
      ),
  };

  return {
    motion: new Proxy({}, motionHandler),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0, on: () => () => {} } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});
