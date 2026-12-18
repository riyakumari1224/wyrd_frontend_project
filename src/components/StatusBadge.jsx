import { Ban, CheckCircle2, Circle, Clock3, Eye } from 'lucide-react';
import { STATUS_META } from '../utils/triage';

const STATUS_ICONS = {
  blocked: Ban,
  client_review: Eye,
  in_progress: Clock3,
  todo: Circle,
  done: CheckCircle2,
};

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || { label: status };
  const Icon = STATUS_ICONS[status] || Circle;

  return (
    <span className={`status-pill status-${status}`}>
      <Icon size={12} strokeWidth={2.2} aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
