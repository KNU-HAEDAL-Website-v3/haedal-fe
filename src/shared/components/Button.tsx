import type {ComponentProps} from 'react';
import '../styles/Button.css';

export function Button({className = '', ...props}: ComponentProps<'button'>) {
    return <button className={`button ${className}`.trimEnd()} {...props} />;
}
