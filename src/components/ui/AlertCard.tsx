import type { Alert } from '../../types';
import { AlertTriangle, Clock } from 'lucide-react';

interface Props { alert: Alert; }

export const AlertCard = ({ alert }: Props) => {
  const isError = alert.severity === 'error';

  return (
    <div className={`flex items-start gap-3 p-3 rounded-xl border ${
      isError
        ? 'bg-rose-50 border-rose-100'
        : 'bg-yellow-50 border-yellow-100'
    }`}>
      {isError
        ? <AlertTriangle size={16} className="text-rose-500 mt-0.5 shrink-0" />
        : <Clock size={16} className="text-yellow-500 mt-0.5 shrink-0" />
      }
      <div>
        <p className={`text-sm font-semibold ${isError ? 'text-rose-700' : 'text-yellow-700'}`}>
          {alert.message}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">
          {alert.vehicleId} • {alert.date}
        </p>
      </div>
    </div>
  );
};