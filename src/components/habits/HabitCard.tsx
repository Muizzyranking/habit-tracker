"use client";

import { useState } from "react";
import { getHabitSlug } from "@/lib/slug";
import { calculateCurrentStreak } from "@/lib/streaks";
import type { Habit } from "@/types/habit";

interface HabitCardProps {
	habit: Habit;
	onToggleComplete: (habit: Habit) => void;
	onEdit: (habit: Habit) => void;
	onDelete: (habit: Habit) => void;
}

function getLast7Days(): string[] {
	const days: string[] = [];
	const now = new Date();
	for (let i = 6; i >= 0; i--) {
		const d = new Date(now);
		d.setDate(d.getDate() - i);
		days.push(d.toISOString().slice(0, 10));
	}
	return days;
}

export default function HabitCard({
	habit,
	onToggleComplete,
	onEdit,
	onDelete,
}: HabitCardProps) {
	const [confirmDelete, setConfirmDelete] = useState(false);
	const slug = getHabitSlug(habit.name);
	const today = new Date().toISOString().slice(0, 10);
	const isCompletedToday = habit.completions.includes(today);
	const streak = calculateCurrentStreak(habit.completions);
	const last7 = getLast7Days();

	return (
		<div
			data-testid={`habit-card-${slug}`}
			className={`rounded-[14px] border p-[14px_16px] transition-[background-color,border-color] duration-200 ease-in-out ${
				isCompletedToday
					? "bg-(--color-success-bg) border-(--color-success-border)"
					: "bg-(--color-surface) border-(--color-border)"
			}`}
		>
			{/* Top row */}
			<div className="flex items-center gap-3">
				{/* Completion toggle */}
				<button
					type="button"
					data-testid={`habit-complete-${slug}`}
					onClick={() => onToggleComplete(habit)}
					aria-label={
						isCompletedToday
							? `Mark ${habit.name} incomplete`
							: `Mark ${habit.name} complete`
					}
					aria-pressed={isCompletedToday}
					className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] border-[1.5px] transition-[background-color,border-color] duration-150 ease-in-out cursor-pointer ${
						isCompletedToday
							? "bg-(--color-accent) border-(--color-accent)"
							: "bg-transparent border-(--color-border-strong)"
					}`}
				>
					{isCompletedToday && (
						<svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
							<polyline
								points="2,6.5 5.5,10 11,3"
								stroke="#fff"
								strokeWidth="2.2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}
				</button>

				{/* Name */}
				<div className="min-w-0 flex-1">
					<p
						className={`overflow-hidden text-ellipsis whitespace-nowrap font-(--font-display) text-[0.95rem] font-semibold transition-colors duration-200 ${
							isCompletedToday
								? "text-(--color-text-muted) line-through"
								: "text-(--color-text-primary)"
						}`}
					>
						{habit.name}
					</p>
					{habit.description && (
						<p className="mt-[2px] overflow-hidden text-ellipsis whitespace-nowrap font-(--font-display) text-[0.75rem] text-(--color-text-muted)">
							{habit.description}
						</p>
					)}
				</div>
			</div>

			{/* Streak + dot grid */}
			<div className="mt-3 flex items-center justify-between">
				<div
					data-testid={`habit-streak-${slug}`}
					className="font-(--font-mono) text-[0.72rem]"
				>
					<span className="font-medium text-(--color-accent)">{streak}</span>{" "}
					<span className="text-(--color-text-muted)">
						{streak === 1 ? "day streak" : "day streak"}
					</span>
				</div>

				{/* 7-day dot grid */}
				{/** biome-ignore lint/a11y/useAriaPropsSupportedByRole:ignore> */}
<div className="flex items-center gap-[3px]" aria-label="Last 7 days activity">
					{last7.map((day) => {
						const isToday = day === today;
						const isDone = habit.completions.includes(day);
						return (
							<div
								key={day}
								title={day}
								className={`h-[7px] w-[7px] rounded-[2px] transition-colors duration-150 ${
									isDone ? "bg-(--color-accent)" : "bg-(--color-border-strong)"
								}`}
								style={{
									opacity: isDone ? (isToday ? 1 : 0.75) : 0.4,
									boxShadow: isToday && isDone ? "0 0 0 2px var(--color-accent-muted)" : "none",
								}}
							/>
						);
					})}
				</div>
			</div>

			{/* Action row */}
			{!confirmDelete ? (
				<div className="mt-3 flex gap-2 border-t border-(--color-border) pt-3">
					<button
						type="button"
						data-testid={`habit-edit-${slug}`}
						onClick={() => onEdit(habit)}
						className="btn-ghost h-8 flex-1 text-[0.75rem]"
					>
						Edit
					</button>
					<button
						type="button"
						data-testid={`habit-delete-${slug}`}
						onClick={() => setConfirmDelete(true)}
						className="btn-danger h-8 flex-1 text-[0.75rem]"
					>
						Delete
					</button>
				</div>
			) : (
				<div className="mt-3 border-t border-(--color-border) pt-3">
					<p className="mb-[10px] text-center font-(--font-mono) text-[0.7rem] text-(--color-text-secondary)">
						Delete &ldquo;{habit.name}&rdquo;? This cannot be undone.
					</p>
					<div className="flex gap-2">
						<button
							type="button"
							onClick={() => setConfirmDelete(false)}
							className="btn-ghost h-8 flex-1 text-[0.75rem]"
						>
							Cancel
						</button>
						<button
							type="button"
							data-testid="confirm-delete-button"
							onClick={() => onDelete(habit)}
							className="h-8 flex-1 cursor-pointer rounded-lg border-none bg-(--color-accent) font-(--font-display) text-[0.75rem] font-semibold text-white"
						>
							Yes, delete
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
