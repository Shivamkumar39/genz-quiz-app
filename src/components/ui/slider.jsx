import * as React from "react";

// Mock implementation for external utilities and components
const cn = (...classes) => classes.filter(Boolean).join(" ");

// Mock Radix Primitives for the slider elements
const SliderPrimitive = {
  Root: React.forwardRef((props, ref) => <div ref={ref} {...props} />),
  Track: (props) => <div {...props} />,
  Range: (props) => <div {...props} />,
  Thumb: (props) => <div {...props} />,
};

const Slider = React.forwardRef(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn("relative flex w-full touch-none select-none items-center", className)}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
));
Slider.displayName = "Slider";

export { Slider };