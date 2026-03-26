import React from 'react';
import { Button } from '@/components/ui/button';
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckCircleIcon, StarIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

type FREQUENCY = 'monthly' | 'yearly';
const frequencies: FREQUENCY[] = ['monthly', 'yearly'];

interface Plan {
	name: string;
	info: string;
	price: {
		monthly: number;
		yearly: number;
	};
	features: {
		text: string;
		tooltip?: string;
	}[];
	btn: {
		text: string;
		href: string;
	};
	highlighted?: boolean;
}

interface PricingSectionProps extends React.ComponentProps<'div'> {
	plans: Plan[];
	heading: string;
	description?: string;
}

export function PricingSection({
	plans,
	heading,
	description,
	...props
}: PricingSectionProps) {
	const [frequency, setFrequency] = React.useState<'monthly' | 'yearly'>(
		'monthly',
	);

	return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center space-y-20 p-4',
        props.className,
      )}
      {...props}
    >
			<div className="mx-auto max-w-2xl space-y-6 pt-10">
				<h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-white">
					{heading}
				</h2>
				{description && (
					<p className="text-white/60 text-center text-base md:text-lg">
						{description}
					</p>
				)}
			</div>
			<PricingFrequencyToggle
				frequency={frequency}
				setFrequency={setFrequency}
			/>
			<div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 md:grid-cols-3 pt-12">
				{plans.map((plan) => (
					<PricingCard plan={plan} key={plan.name} frequency={frequency} />
				))}
			</div>
		</div>
	);
}

type PricingFrequencyToggleProps = React.ComponentProps<'div'> & {
	frequency: FREQUENCY;
	setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
};

export function PricingFrequencyToggle({
	frequency,
	setFrequency,
	...props
}: PricingFrequencyToggleProps) {
	return (
		<div
			className={cn(
				'bg-white/5 mx-auto flex items-center gap-1 w-fit rounded-full border border-white/10 p-1 mt-10',
				props.className,
			)}
			{...props}
		>
			{frequencies.map((freq) => (
				<button
					key={freq}
					onClick={() => setFrequency(freq)}
					className="relative px-6 py-2 text-sm capitalize text-white"
				>
					<span className="relative z-10 mix-blend-difference">{freq}</span>
					{frequency === freq && (
						<motion.span
							layoutId="frequency"
							transition={{ type: 'spring', duration: 0.4 }}
							className="bg-white absolute inset-0 z-0 rounded-full"
						/>
					)}
				</button>
			))}
		</div>
	);
}

type PricingCardProps = React.ComponentProps<'div'> & {
	plan: Plan;
	frequency?: FREQUENCY;
};

export function PricingCard({
	plan,
	className,
	frequency = frequencies[0],
	...props
}: PricingCardProps) {
	return (
		<div
			className={cn(
				'relative flex w-full flex-col rounded-[24px]',
				'bg-[rgba(255,255,255,0.03)] backdrop-blur-[12px] border border-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
				plan.highlighted && 'bg-[rgba(255,255,255,0.05)] backdrop-blur-[24px] border-[rgba(255,255,255,0.12)]',
				className,
			)}
			{...props}
		>
			{plan.highlighted && (
				<BorderTrail
					style={{
						boxShadow:
							'0px 0px 60px 30px rgb(255 255 255 / 15%), 0 0 100px 60px rgb(255 255 255 / 10%)',
					}}
					size={100}
				/>
			)}
			<div
				className={cn(
					'rounded-t-[24px] border-b border-white/10 p-8',
					plan.highlighted && 'bg-white/5',
				)}
			>
				<div className="absolute top-6 right-6 z-10 flex items-center gap-2">
					{plan.highlighted && (
						<p className="bg-white text-black flex items-center gap-1 rounded-md border border-white/20 px-2 py-1 text-xs font-semibold">
							<StarIcon className="h-3 w-3 fill-current" />
							Popular
						</p>
					)}
					{frequency === 'yearly' && (
						<p className="bg-white text-black flex items-center gap-1 rounded-md border border-white/20 px-2 py-1 text-xs font-semibold">
							{Math.round(
								((plan.price.monthly * 12 - plan.price.yearly) /
									(plan.price.monthly * 12)) *
									100,
							)}
							% off
						</p>
					)}
				</div>

				<div className="text-2xl font-medium text-white">{plan.name}</div>
				<p className="text-white/60 text-base font-normal mt-2">{plan.info}</p>
				<h3 className="mt-8 flex items-end gap-1">
					<span className="text-5xl font-bold font-heading italic text-white">${plan.price[frequency]}</span>
					<span className="text-white/60 mb-2">
						{plan.name !== 'Free'
							? '/' + (frequency === 'monthly' ? 'month' : 'year')
							: ''}
					</span>
				</h3>
			</div>
			<div
				className={cn(
					'text-white/80 space-y-6 px-8 py-10 text-sm md:text-base',
					plan.highlighted && 'bg-white/5',
				)}
			>
				{plan.features.map((feature, index) => (
					<div key={index} className="flex items-center gap-4">
						<CheckCircleIcon className="text-white/80 h-4 w-4" />
						<TooltipProvider>
							<Tooltip delayDuration={0}>
								<TooltipTrigger asChild>
									<p
										className={cn(
											feature.tooltip &&
												'cursor-pointer border-b border-dashed border-white/30',
										)}
									>
										{feature.text}
									</p>
								</TooltipTrigger>
								{feature.tooltip && (
									<TooltipContent className="bg-black border-white/20 text-white">
										<p>{feature.tooltip}</p>
									</TooltipContent>
								)}
							</Tooltip>
						</TooltipProvider>
					</div>
				))}
			</div>
			<div
				className={cn(
					'mt-auto w-full border-t border-white/10 p-6 rounded-b-[24px]',
					plan.highlighted && 'bg-white/5',
				)}
			>
				<Button
					className={cn("w-full py-6 text-base font-semibold", plan.highlighted ? "bg-white text-black hover:bg-white/90" : "bg-white/10 text-white hover:bg-white/20")}
					variant={plan.highlighted ? 'default' : 'secondary'}
					asChild
				>
					<Link to={plan.btn.href}>{plan.btn.text}</Link>
				</Button>
			</div>
		</div>
	);
}


type BorderTrailProps = {
  className?: string;
  size?: number;
  delay?: number;
  onAnimationComplete?: () => void;
  style?: React.CSSProperties;
};

export function BorderTrail({
  className,
  size = 60,
  delay,
  onAnimationComplete,
  style,
}: BorderTrailProps) {
  const BASE_TRANSITION = {
    repeat: Infinity,
    duration: 5,
    ease: 'linear' as const,
  };

  return (
    <div className='pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]'>
      <motion.div
        className={cn('absolute aspect-square bg-white/40', className)}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          ...style,
        }}
        animate={{
          offsetDistance: ['0%', '100%'],
        }}
        transition={{
          ...BASE_TRANSITION,
          delay: delay,
        }}
        onAnimationComplete={onAnimationComplete}
      />
    </div>
  );
}
