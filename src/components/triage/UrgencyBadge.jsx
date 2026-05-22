// UrgencyBadge — Clean severity badge
import './UrgencyBadge.css';

const CONFIG = {
  1: { label: 'Self-Care',    className: 'ub-safe'      },
  2: { label: 'See a Doctor', className: 'ub-mild'      },
  3: { label: 'Urgent Care',  className: 'ub-urgent'    },
  4: { label: 'Emergency',    className: 'ub-emergency'  },
  5: { label: 'CALL 112 NOW', className: 'ub-critical'  },
};

const UrgencyBadge = ({ level, size = 'md' }) => {
  const c = CONFIG[level] || CONFIG[1];
  return (
    <span className={`urgency-badge ${c.className} ub-${size}`} role="status" aria-label={`Urgency: ${c.label}`}>
      {c.label}
    </span>
  );
};

export default UrgencyBadge;
