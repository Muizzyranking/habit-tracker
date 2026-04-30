import HabitList from "@/components/habits/HabitList";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <HabitList />
    </ProtectedRoute>
  );
}
