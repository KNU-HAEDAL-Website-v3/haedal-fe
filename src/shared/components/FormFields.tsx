import type {ComponentProps} from 'react';
import '../styles/FormFields.css';

export function Input({className = '', ...props}: ComponentProps<'input'>) {
    return <input className={`form-field ${className}`.trimEnd()} {...props} />;
}

export function Select({className = '', ...props}: ComponentProps<'select'>) {
    return <select className={`form-field ${className}`.trimEnd()} {...props} />;
}

export function Textarea({className = '', ...props}: ComponentProps<'textarea'>) {
    return <textarea className={`form-field ${className}`.trimEnd()} {...props} />;
}
