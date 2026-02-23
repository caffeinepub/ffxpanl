import { DashboardButton } from './DashboardButton';

const CONTROL_BUTTONS = [
  'AIMBOT',
  'HEADSHOT BOOST',
  'SENSITIVITY',
  'FPS BOOST',
  'SETTINGS'
];

export function DashboardControls() {
  return (
    <div className="w-full max-w-4xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {CONTROL_BUTTONS.map((label, index) => (
          <div
            key={label}
            className="animate-fade-in"
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: 'backwards'
            }}
          >
            <DashboardButton label={label} />
          </div>
        ))}
      </div>
    </div>
  );
}
