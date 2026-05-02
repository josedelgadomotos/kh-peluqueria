export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface AdminBooking {
  id: string;
  service_id: string;
  service_name: string;
  duration_min: number;
  price_from: number;
  start_at: string;
  end_at: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  dog_name: string | null;
  dog_breed: string | null;
  notes: string | null;
  status: BookingStatus;
  created_at: string;
}

export const STATUS_LABEL: Record<BookingStatus, string> = {
  pending:   'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada',
};

export const STATUS_STYLE: Record<BookingStatus, string> = {
  pending:   'bg-amber-50 text-amber-700 ring-amber-200',
  confirmed: 'bg-blue-50 text-blue-700 ring-blue-200',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  cancelled: 'bg-zinc-100 text-zinc-500 ring-zinc-200',
};
