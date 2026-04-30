"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { logout } from "@/lib/auth";
import { STORAGE_KEYS } from "@/lib/constants";
import {
	createHabit,
	deleteHabit,
	getHabitsForUser,
	persistHabitCompletion,
	updateHabit,
} from "@/lib/habits";
import { useSession } from "@/lib/useSession";
import type { Habit } from "@/types/habit";
import HabitCard from "./HabitCard";
import HabitForm from "./HabitForm";

export default function HabitList() {
	const router = useRouter();
	const { session } = useSession();
	const [habits, setHabits] = useState<Habit[]>([]);
	const [formOpen, setFormOpen] = useState(false);
	const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

	useEffect(() => {
		if (session) {
			setHabits(getHabitsForUser(session.userId));
		}
	}, [session]);

	useEffect(() => {
		const onStorage = (e: StorageEvent) => {
			if (e.key === STORAGE_KEYS.HABITS && session) {
				setHabits(getHabitsForUser(session.userId));
			}
		};
		window.addEventListener("storage", onStorage);
		return () => window.removeEventListener("storage", onStorage);
	}, [session]);

	function handleLogout() {
		logout();
		router.replace("/login");
	}

	function handleCreate(name: string, description: string) {
		if (!session) return;
		const newHabit = createHabit(session.userId, name, description);
		setHabits((prev) => [...prev, newHabit]);
		setFormOpen(false);
	}

	function handleEdit(habit: Habit) {
		setEditingHabit(habit);
	}

	function handleUpdate(name: string, description: string) {
		if (!editingHabit) return;
		const updated = updateHabit(editingHabit.id, { name, description });
		if (updated) {
			setHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
		}
		setEditingHabit(null);
	}

	function handleDelete(habit: Habit) {
		deleteHabit(habit.id);
		setHabits((prev) => prev.filter((h) => h.id !== habit.id));
	}

	function handleToggleComplete(habit: Habit) {
		const today = new Date().toISOString().slice(0, 10);
		const updated = persistHabitCompletion(habit, today);
		setHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
	}

	const today = new Date();
	const dayName = today.toLocaleDateString("en-US", { weekday: "short" });
	const monthDay = today.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
	});
	const todayStr = today.toISOString().slice(0, 10);
	const completedCount = habits.filter((h) =>
		h.completions.includes(todayStr),
	).length;

	return (
		<div
			data-testid="dashboard-page"
			className="mx-auto flex min-h-[100dvh] w-full max-w-[560px] flex-col bg-(--color-bg)"
		>
			{/* Header */}
			<header className="sticky top-0 z-10 border-b border-(--color-border) bg-(--color-bg) px-5 py-4">
				<div className="mb-3 flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--color-accent)">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
								<path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
								<rect x="3" y="4" width="18" height="18" rx="4" stroke="#fff" strokeWidth="2" />
								<path d="M8 2v4M16 2v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
							</svg>
						</div>
						<span className="font-(--font-display) text-[0.95rem] font-bold text-(--color-text-primary)">
							Habit Tracker
						</span>
					</div>

					<div className="flex items-center gap-2">
						<ThemeToggle />
						<button
							type="button"
							data-testid="auth-logout-button"
							onClick={handleLogout}
							className="btn-ghost h-9 px-3 text-[0.8rem]"
						>
							Log out
						</button>
					</div>
				</div>

				<div>
					<p className="mb-0.5 font-(--font-mono) text-[0.65rem] uppercase tracking-[0.12em] text-(--color-text-muted)">
						{dayName} · {monthDay}
					</p>
					<h1 className="font-(--font-display) text-[1.2rem] font-bold tracking-tight text-(--color-text-primary)">
						{habits.length > 0
							? `${completedCount} of ${habits.length} done`
							: "Your habits"}
					</h1>
				</div>
			</header>

			{/* Habit list */}
			<main className="flex flex-1 flex-col gap-2.5 px-5 py-4">
				{habits.length === 0 ? (
					<div
						data-testid="empty-state"
						className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-[60px] text-center"
					>
						<div className="mb-1 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--color-accent-muted)">
							<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
								<path d="M12 5v14M5 12h14" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" />
							</svg>
						</div>
						<h2 className="font-(--font-display) text-[1.1rem] font-bold text-(--color-text-primary)">
							No habits yet
						</h2>
						<p className="font-(--font-mono) text-xs leading-relaxed text-(--color-text-muted)">
							Start building your streak.
							<br />
							Add your first habit below.
						</p>
					</div>
				) : (
					habits.map((habit) => (
						<HabitCard
							key={habit.id}
							habit={habit}
							onToggleComplete={handleToggleComplete}
							onEdit={handleEdit}
							onDelete={handleDelete}
						/>
					))
				)}
			</main>

			{/* Bottom CTA */}
			<div className="sticky bottom-0 border-t border-(--color-border) bg-(--color-bg) px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
				<button
					type="button"
					data-testid="create-habit-button"
					onClick={() => setFormOpen(true)}
					className="btn-primary w-full"
				>
					<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
						<path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
					</svg>
					New Habit
				</button>
			</div>

			{/* Create form */}
			<HabitForm
				open={formOpen}
				onClose={() => setFormOpen(false)}
				onSave={handleCreate}
				mode="create"
			/>

			{/* Edit form */}
			<HabitForm
				open={editingHabit !== null}
				onClose={() => setEditingHabit(null)}
				onSave={handleUpdate}
				initialValues={
					editingHabit
						? { name: editingHabit.name, description: editingHabit.description }
						: undefined
				}
				mode="edit"
			/>
		</div>
	);
}
