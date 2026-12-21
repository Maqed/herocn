"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "cn";

function Slider({
	className,
	defaultValue,
	value,
	min = 0,
	max = 100,
	...props
}: SliderPrimitive.Root.Props) {
	const _values = Array.isArray(value)
		? value
		: Array.isArray(defaultValue)
			? defaultValue
			: [min, max];

	return (
		<SliderPrimitive.Root
			className={cn(
				"data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
				className,
			)}
			data-slot="slider"
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			thumbAlignment="edge"
			thumbCollisionBehavior="swap"
			{...props}
		>
			<SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-dragging:cursor-grabbing data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col">
				<SliderPrimitive.Track
					data-slot="slider-track"
					className="bg-muted relative grow overflow-hidden rounded-xl select-none data-[orientation=horizontal]:h-5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-4.5"
				>
					<SliderPrimitive.Indicator
						data-slot="slider-range"
						className="bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
					/>
				</SliderPrimitive.Track>
				{Array.from({ length: _values.length }, (_, index) => (
					<SliderPrimitive.Thumb
						data-slot="slider-thumb"
						key={index}
						className="group/slider-thumb has-focus-visible:focus-ring bg-primary flex shrink-0 cursor-grab items-center justify-center rounded-xl shadow-(--field-shadow) transition-[color,background-color,box-shadow] select-none data-disabled:pointer-events-none data-disabled:cursor-default data-dragging:cursor-grabbing data-[orientation=horizontal]:h-5.25 data-[orientation=horizontal]:w-7 data-[orientation=vertical]:h-6.5 data-[orientation=vertical]:w-4.5"
					>
						<div
							className={cn(
								"block bg-white transition duration-200 ease-out group-active/slider-thumb:scale-90 group-data-disabled/slider-thumb:scale-100",
								"group-data-[orientation=horizontal]/slider-thumb:h-4 group-data-[orientation=horizontal]/slider-thumb:w-6",
								"group-data-[orientation=vertical]/slider-thumb:h-5.5 group-data-[orientation=vertical]/slider-thumb:w-3.5",
								"rounded-lg",
							)}
						/>
					</SliderPrimitive.Thumb>
				))}
			</SliderPrimitive.Control>
		</SliderPrimitive.Root>
	);
}

export { Slider };
