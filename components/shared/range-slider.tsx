'use client';

import React from 'react';
import { Slider as SliderPrimitive } from '@base-ui/react/slider';

import { cn } from 'cn';

type SliderProps = {
  className?: string;
  min: number;
  max: number;
  step: number;
  formatLabel?: (value: number) => string;
  value?: number[] | readonly number[];
  onValueChange?: (values: number[]) => void;
  onValueCommitted?: (values: number[]) => void;
};

const RangeSlider = React.forwardRef(
  (
    {
      className,
      min,
      max,
      step,
      formatLabel,
      value,
      onValueChange,
      onValueCommitted,
      ...props
    }: SliderProps,
    ref,
  ) => {
    const initialValue = Array.isArray(value) ? value : [min, max];
    const [localValues, setLocalValues] = React.useState(initialValue);

    React.useEffect(() => {
      // Update localValues when the external value prop changes
      setLocalValues(Array.isArray(value) ? value : [min, max]);
    }, [min, max, value]);

    const handleValueChange = (newValues: number[]) => {
      setLocalValues(newValues);
      if (onValueChange) {
        onValueChange(newValues);
      }
    };

    return (
      <SliderPrimitive.Root
        ref={ref as React.RefObject<HTMLDivElement>}
        min={min}
        max={max}
        step={step}
        value={localValues}
        onValueChange={handleValueChange}
        onValueCommitted={(next) => onValueCommitted?.(next as number[])}
        className={cn('relative flex w-full touch-none select-none mb-6 items-center', className)}
        {...props}>
        <SliderPrimitive.Control className="relative flex w-full items-center py-2">
          <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-semigray">
            <SliderPrimitive.Indicator className="absolute h-full bg-primary" />
          </SliderPrimitive.Track>
          {localValues.map((value, index) => (
            <React.Fragment key={index}>
              <div
                className="absolute text-center -translate-x-1/2 pointer-events-none"
                style={{
                  left: `${((value - min) / (max - min)) * 100}%`,
                  top: '20px',
                }}>
                <span className="text-sm">{formatLabel ? formatLabel(value) : value}</span>
              </div>
              <SliderPrimitive.Thumb
                index={index}
                className="block h-4 w-4 rounded-full border border-primary/50 cursor-pointer bg-white shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              />
            </React.Fragment>
          ))}
        </SliderPrimitive.Control>
      </SliderPrimitive.Root>
    );
  },
);

RangeSlider.displayName = 'RangeSlider';

export { RangeSlider };
