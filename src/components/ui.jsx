import { Link } from 'react-router-dom';
import { errorMessage } from '../lib/supabase.js';

export function Button({ children, variant = 'primary', type = 'button', ...props }) {
  const { className = '', ...rest } = props;
  return <button type={type} className={`button button--${variant} ${className}`} {...rest}>{children}</button>;
}
export function ActionLink({ to, children, variant = 'primary' }) {
  return <Link className={`button button--${variant}`} to={to}>{children}</Link>;
}
export function Field({ label, name, error, hint, children }) {
  return <div className="field">
    <label htmlFor={name}>{label}</label>{children}
    {hint && <small className="hint">{hint}</small>}
    {error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}
  </div>;
}
export function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading">
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <p className="muted">{description}</p>}</div>
    {action && <div className="heading-action">{action}</div>}
  </div>;
}
export function Loading({ message = '기록을 불러오고 있습니다…' }) {
  return <div className="state-panel" role="status"><span className="spinner" /><p>{message}</p></div>;
}
export function EmptyState({ title = '표시할 데이터가 없습니다.', description, action }) {
  return <div className="state-panel"><div className="state-icon" aria-hidden="true">▤</div><h2>{title}</h2>{description && <p className="muted">{description}</p>}{action}</div>;
}
export function ErrorState({ error, onRetry, title = '요청에 실패했습니다.' }) {
  return <div className="state-panel error-panel" role="alert"><div className="state-icon" aria-hidden="true">!</div><h2>{title}</h2><p>{errorMessage(error)}</p>{onRetry && <Button onClick={onRetry} variant="secondary">다시 시도</Button>}</div>;
}
export function StatusBadge({ status }) {
  const variant = status === '완료' ? 'done' : status === '진행 중' ? 'progress' : 'planned';
  return <span className={`status status--${variant}`}><span aria-hidden="true">●</span> {status}</span>;
}
export function Card({ children, className = '' }) {
  return <article className={`card ${className}`}>{children}</article>;
}
